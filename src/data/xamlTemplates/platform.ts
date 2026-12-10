export const platformTemplates: Record<string, string> = {
  // MultipleWindows
  AppWindow: `var appWindow = this.AppWindow;
appWindow.Resize(new SizeInt32(1120, 720));
appWindow.SetPresenter(AppWindowPresenterKind.CompactOverlay);`,

  AppWindowTitleBar: `appWindow.TitleBar.ExtendsContentIntoTitleBar = true;
appWindow.TitleBar.ButtonBackgroundColor = Colors.Transparent;`,

  TitleBar: `<TitleBar Title="WinUI 3 Studio"
          Subtitle="Preview"
          IsBackButtonVisible="True"
          IsPaneToggleButtonVisible="True">
    <TitleBar.Content>
        <AutoSuggestBox PlaceholderText="Search..." Width="240" />
    </TitleBar.Content>
</TitleBar>`,

  Windowing: `var secondaryWindow = new Window();
secondaryWindow.Title = "Inspector";
secondaryWindow.SystemBackdrop = new MicaBackdrop();
secondaryWindow.Activate();`,

  // System
  Clipboard: `var dp = new DataPackage();
dp.SetText("Copied from WinUI 3");
Clipboard.SetContent(dp);`,

  ContentIsland: `var island = ContentIsland.Create(compositor, rootVisual);`,

  StoragePickers: `var picker = new FileOpenPicker();
picker.FileTypeFilter.Add(".xaml");
WinRT.Interop.InitializeWithWindow.Initialize(picker, hWnd);
var file = await picker.PickSingleFileAsync();`,

  // Shell
  AppNotification: `var notification = new AppNotificationBuilder()
    .AddText("Build Succeeded")
    .AddText("WinUI3App.msix packaged in 2.4s")
    .BuildNotification();
AppNotificationManager.Default.Show(notification);`,

  BadgeNotificationManager: `BadgeNotificationManager.Current.SetBadgeAsCount(5);`,

  JumpList: `var jumpList = await JumpList.LoadCurrentAsync();
jumpList.Items.Add(JumpListItem.CreateWithArguments("/new", "New Window"));
await jumpList.SaveAsync();`,
};
