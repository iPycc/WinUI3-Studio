export const inputTemplates: Record<string, string> = {
  // BasicInput
  Button: `<StackPanel Orientation="Horizontal" Spacing="12">
    <Button Content="Standard Button" />
    <Button Content="Accent Button" Style="{StaticResource AccentButtonStyle}" />
    <Button IsEnabled="False" Content="Disabled" />
</StackPanel>`,

  DropDownButton: `<DropDownButton Content="Email">
    <DropDownButton.Flyout>
        <MenuFlyout Placement="Bottom">
            <MenuFlyoutItem Text="Send" Icon="Send" />
            <MenuFlyoutItem Text="Reply" Icon="MailReply" />
            <MenuFlyoutItem Text="Reply All" Icon="MailReplyAll" />
        </MenuFlyout>
    </DropDownButton.Flyout>
</DropDownButton>`,

  HyperlinkButton: `<HyperlinkButton Content="Microsoft WinUI 3 Docs"
                 NavigateUri="https://learn.microsoft.com/windows/apps/winui/winui3/" />`,

  RepeatButton: `<RepeatButton Content="Hold to Increment"
              Delay="250"
              Interval="100" />`,

  ToggleButton: `<ToggleButton Content="Bold"
              IsChecked="True" />`,

  SplitButton: `<SplitButton Content="Choose Color">
    <SplitButton.Flyout>
        <Flyout Placement="Bottom">
            <ColorPicker IsColorChannelTextInputVisible="False" />
        </Flyout>
    </SplitButton.Flyout>
</SplitButton>`,

  ToggleSplitButton: `<ToggleSplitButton IsChecked="True">
    <SymbolIcon Symbol="Bullets" />
    <ToggleSplitButton.Flyout>
        <MenuFlyout Placement="Bottom">
            <MenuFlyoutItem Text="Bulleted List" />
            <MenuFlyoutItem Text="Numbered List" />
        </MenuFlyout>
    </ToggleSplitButton.Flyout>
</ToggleSplitButton>`,

  CheckBox: `<StackPanel Spacing="8">
    <CheckBox Content="Option A" IsChecked="True" />
    <CheckBox Content="Indeterminate" IsThreeState="True" IsChecked="{x:Null}" />
    <CheckBox Content="Disabled" IsEnabled="False" />
</StackPanel>`,

  ColorPicker: `<ColorPicker ColorSpectrumShape="Box"
             IsMoreButtonVisible="True"
             IsColorSliderVisible="True"
             IsColorChannelTextInputVisible="True"
             IsHexInputVisible="True"
             IsAlphaEnabled="True" />`,

  ComboBox: `<ComboBox Header="Theme Color"
          PlaceholderText="Pick a color"
          Width="220"
          SelectedIndex="0">
    <x:String>Windows Blue</x:String>
    <x:String>Iris Purple</x:String>
    <x:String>Teal Green</x:String>
    <x:String>Terracotta</x:String>
</ComboBox>`,

  RadioButton: `<RadioButtons Header="Background Material" SelectedIndex="0">
    <RadioButton Content="Mica" />
    <RadioButton Content="Mica Alt" />
    <RadioButton Content="Desktop Acrylic" />
</RadioButtons>`,

  RatingControl: `<RatingControl Caption="4.5 / 5"
               PlaceholderValue="4"
               Value="4.5"
               IsClearEnabled="True" />`,

  Slider: `<Slider Header="Volume"
        Width="260"
        Minimum="0"
        Maximum="100"
        Value="64"
        TickFrequency="10"
        TickPlacement="Outside" />`,

  ToggleSwitch: `<ToggleSwitch Header="Auto-save documents"
              OnContent="On"
              OffContent="Off"
              IsOn="True" />`,

  // Text
  AutoSuggestBox: `<AutoSuggestBox PlaceholderText="Search WinUI controls..."
                QueryIcon="Find"
                Width="280" />`,

  NumberBox: `<NumberBox Header="Corner Radius"
           Value="8"
           Minimum="0"
           Maximum="32"
           SmallChange="1"
           LargeChange="4"
           SpinButtonPlacementMode="Inline" />`,

  PasswordBox: `<PasswordBox Header="Account Password"
             PlaceholderText="Enter password"
             PasswordRevealMode="Peek"
             Width="260" />`,

  RichEditBox: `<RichEditBox Header="Notes"
             PlaceholderText="Type formatted text..."
             Height="120"
             Width="360" />`,

  RichTextBlock: `<RichTextBlock TextWrapping="Wrap">
    <Paragraph>
        <Bold>WinUI 3</Bold> uses <Italic>DirectWrite</Italic> for crisp
        <Run Foreground="{ThemeResource AccentTextFillColorPrimaryBrush}">Segoe UI Variable</Run> rendering.
    </Paragraph>
</RichTextBlock>`,

  TextBlock: `<StackPanel Spacing="6">
    <TextBlock Text="Title TextBlock" Style="{StaticResource TitleTextBlockStyle}" />
    <TextBlock Text="Subtitle TextBlock" Style="{StaticResource SubtitleTextBlockStyle}" />
    <TextBlock Text="Body TextBlock" Style="{StaticResource BodyTextBlockStyle}" />
</StackPanel>`,

  TextBox: `<TextBox Header="Display Name"
         PlaceholderText="Enter your name"
         Width="260" />`,

  // DateAndTime
  CalendarDatePicker: `<CalendarDatePicker Header="Release Date"
                    PlaceholderText="Pick a date" />`,

  CalendarView: `<CalendarView SelectionMode="Single"
              IsTodayHighlighted="True" />`,

  DatePicker: `<DatePicker Header="Birthday" />`,

  TimePicker: `<TimePicker Header="Alarm Time" ClockIdentifier="24HourClock" />`,
};
