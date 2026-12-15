import type { WindowDoc } from './xamlEngine';
import { validateWindowDoc } from './xamlValidator.ts';
import { generateCodeBehindCs, isXamlClassName, serializeWindowToXaml } from './xamlEngine.ts';

// Zero-dependency standard PKZIP (Store / Method 0) generator for Visual Studio WinUI 3 Project Export
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

export interface ZipEntry {
  path: string;
  content: string;
}

export function buildZipBlob(entries: ZipEntry[]): Blob {
  const encoder = new TextEncoder();
  if (entries.length >= 0xffff) throw new Error('Too many files for a ZIP archive.');
  const paths = new Set<string>();
  const localChunks: BlobPart[] = [];
  const centralChunks: BlobPart[] = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = encoder.encode(entry.path);
    const key = entry.path.normalize('NFC').toLowerCase();
    if (paths.has(key) || /[\\:\x00-\x1f]/.test(key) ||
        key.split('/').some(segment => !segment || segment === '.' || segment === '..')) {
      throw new Error('Invalid or duplicate ZIP path: ' + entry.path);
    }
    if (nameBytes.length > 0xffff) throw new Error('ZIP filename is too long.');
    paths.add(key);
    const dataBytes = encoder.encode(entry.content);
    if (offset + 30 + nameBytes.length + dataBytes.length >= 0xffffffff) {
      throw new Error('The files exceed the standard ZIP size limit.');
    }
    const crc = crc32(dataBytes);
    const size = dataBytes.length;

    // Local File Header (30 bytes + filename)
    const lh = new ArrayBuffer(30 + nameBytes.length);
    const lv = new DataView(lh);
    lv.setUint32(0, 0x04034b50, true); // signature
    lv.setUint16(4, 20, true); // version needed
    lv.setUint16(6, 0x0800, true); // UTF-8 flag
    lv.setUint16(8, 0, true); // store (no compression)
    lv.setUint16(10, 0, true); // mod time
    lv.setUint16(12, 0x5421, true); // mod date
    lv.setUint32(14, crc, true);
    lv.setUint32(18, size, true);
    lv.setUint32(22, size, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    new Uint8Array(lh, 30).set(nameBytes);

    localChunks.push(lh, new Uint8Array(dataBytes));

    // Central Directory Header (46 bytes + filename)
    const ch = new ArrayBuffer(46 + nameBytes.length);
    const cv = new DataView(ch);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0x5421, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, size, true);
    cv.setUint32(24, size, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    new Uint8Array(ch, 46).set(nameBytes);

    centralChunks.push(ch);
    offset += 30 + nameBytes.length + size;
  }

  const centralSize = centralChunks.reduce((sum, c) => sum + (c as ArrayBuffer).byteLength, 0);
  if (offset + centralSize + 22 >= 0xffffffff) throw new Error('The archive exceeds the standard ZIP size limit.');
  const eocd = new ArrayBuffer(22);
  const ev = new DataView(eocd);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  return new Blob([...localChunks, ...centralChunks, eocd], {
    type: 'application/zip',
  });
}

export function buildWinUI3ProjectZip(windows: WindowDoc[], appResourcesXaml: string): Blob {
  const classes = new Set<string>();
  const resources = new DOMParser().parseFromString(appResourcesXaml, 'application/xml');
  if (resources.documentElement.localName !== 'ResourceDictionary' || resources.getElementsByTagName('parsererror').length) {
    throw new Error('AppResources.xaml must be a valid ResourceDictionary.');
  }
  for (const win of windows) {
    const errors = validateWindowDoc(win, 'en-US').filter(issue => issue.severity === 'error');
    if (errors.length) throw new Error(win.className + ': ' + errors.map(issue => issue.tag + ': ' + issue.message).join('; '));
  }
  for (const win of windows) {
    if (!isXamlClassName(win.className) || classes.has(win.className)) {
      throw new Error('Invalid or duplicate x:Class: ' + win.className);
    }
    classes.add(win.className);
  }
  const firstWindow = windows.find(w => (w.rootKind ?? 'Window') === 'Window');
  const firstView = firstWindow ? undefined : windows[0];
  const ns = windows[0]?.className.split('.').slice(0, -1).join('.') || 'WinUI3App';
  let generatedNs = 'WinUI3StudioExport';
  while ([...classes].some(name => name === generatedNs || name.startsWith(generatedNs + '.'))) {
    generatedNs += '_';
  }
  const constructor = firstWindow ? `new global::${firstWindow.className}()`
    : firstView ? `new Window { Content = new global::${firstView.className}() }`
    : 'new Window { Content = new Microsoft.UI.Xaml.Controls.Grid() }';
  const documents = windows.map(win => ({ win, xaml: serializeWindowToXaml(win, true, true) }));
  for (const { win, xaml } of documents) {
    const parsed = new DOMParser().parseFromString(xaml, 'application/xml');
    if (parsed.documentElement.localName === 'parsererror' || parsed.getElementsByTagName('parsererror').length) {
      throw new Error(win.className + ': generated XAML is not valid XML.');
    }
  }
  const markup = documents.map(doc => doc.xaml).join('\n') + '\n' + appResourcesXaml;
  const needsToolkit = markup.includes('using:CommunityToolkit.WinUI.Controls');

  const csproj = `<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>WinExe</OutputType>
    <TargetFramework>net8.0-windows10.0.19041.0</TargetFramework>
    <TargetPlatformMinVersion>10.0.17763.0</TargetPlatformMinVersion>
    <RootNamespace>${ns}</RootNamespace>
    <Platforms>x86;x64;ARM64</Platforms>
    <RuntimeIdentifiers>win-x86;win-x64;win-arm64</RuntimeIdentifiers>
    <UseWinUI>true</UseWinUI>
    <WindowsPackageType>None</WindowsPackageType>
    <Platform Condition="'$(Platform)' == '' Or '$(Platform)' == 'AnyCPU'">x64</Platform>
    <Nullable>enable</Nullable>
  </PropertyGroup>

  <ItemGroup>
    <PackageReference Include="Microsoft.WindowsAppSDK" Version="2.7.0" />
    <PackageReference Include="Microsoft.Windows.SDK.BuildTools" Version="10.0.26100.4948" />${
      needsToolkit
        ? `\n    <PackageReference Include="CommunityToolkit.WinUI.Controls.Primitives" Version="8.2.251219" />\n    <PackageReference Include="CommunityToolkit.WinUI.Controls.SettingsControls" Version="8.2.251219" />`
        : ''
    }
  </ItemGroup>
</Project>
`;

  const appXaml = `<Application
    x:Class="${generatedNs}.App"
    xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
    xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml">
    <Application.Resources>
        <ResourceDictionary>
            <ResourceDictionary.MergedDictionaries>
                <XamlControlsResources xmlns="using:Microsoft.UI.Xaml.Controls" />
                <ResourceDictionary Source="Styles/AppResources.xaml" />
            </ResourceDictionary.MergedDictionaries>
        </ResourceDictionary>
    </Application.Resources>
</Application>
`;

  const appCs = `using Microsoft.UI.Xaml;

namespace ${generatedNs}
{
    public partial class App : Application
    {
        private Window? _window;

        public App()
        {
            this.InitializeComponent();
        }

        protected override void OnLaunched(Microsoft.UI.Xaml.LaunchActivatedEventArgs args)
        {
            _window = ${constructor};
            _window.Activate();
        }
    }
}
`;

  const projectName = /^(?:CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|$)/i.test(ns) || ns.length > 200 ? 'WinUI3Project' : ns;
  const entries: ZipEntry[] = [
    { path: `${projectName}.csproj`, content: csproj },
    { path: 'App.xaml', content: appXaml },
    { path: 'App.xaml.cs', content: appCs },
    { path: 'Styles/AppResources.xaml', content: appResourcesXaml },
  ];

  documents.forEach(({ win, xaml }, index) => {
    // Use an ordinal for the directory and filename so scoped classes and Windows paths stay independent.
    const path = `Documents/Document${index + 1}.xaml`;
    entries.push({ path, content: xaml });
    entries.push({ path: `${path}.cs`, content: generateCodeBehindCs(win) });
  });

  return buildZipBlob(entries);
}
