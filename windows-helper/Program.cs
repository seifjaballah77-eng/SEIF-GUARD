using System;
using System.Drawing;
using System.Runtime.InteropServices;
using System.Text;
using System.Windows.Forms;
namespace SeifPictureCompanion {
 internal static class Program { [STAThread] private static void Main(){Application.EnableVisualStyles();Application.SetCompatibleTextRenderingDefault(false);Application.Run(new CompanionContext());} }
 internal sealed class CompanionContext : ApplicationContext {
  private readonly NotifyIcon tray; private readonly Timer timer; private readonly ToolStripMenuItem status; private bool found;
  public CompanionContext(){var menu=new ContextMenuStrip();status=new ToolStripMenuItem("Waiting for Picture-in-Picture…"){Enabled=false};menu.Items.Add(status);menu.Items.Add("Check now",null,(s,e)=>CheckWindows());menu.Items.Add("Exit",null,(s,e)=>ExitThread());tray=new NotifyIcon{Icon=SystemIcons.Application,Text="SEIF PICTURE Companion",Visible=true,ContextMenuStrip=menu};timer=new Timer{Interval=900};timer.Tick+=(s,e)=>CheckWindows();timer.Start();CheckWindows();}
  private void CheckWindows(){bool current=false;EnumWindows((hWnd,lParam)=>{if(!IsWindowVisible(hWnd))return true;var title=new StringBuilder(512);GetWindowText(hWnd,title,title.Capacity);string t=title.ToString();if(t.IndexOf("Picture-in-Picture",StringComparison.OrdinalIgnoreCase)>=0||t.IndexOf("Picture in picture",StringComparison.OrdinalIgnoreCase)>=0){SetWindowPos(hWnd,new IntPtr(-1),0,0,0,0,0x0001|0x0002|0x0010);current=true;}return true;},IntPtr.Zero);if(current!=found){found=current;status.Text=found?"Floating video is pinned above windows":"Waiting for Picture-in-Picture…";tray.Text=found?"SEIF PICTURE — Floating video pinned":"SEIF PICTURE — Waiting for video";}}
  protected override void ExitThreadCore(){timer.Stop();tray.Visible=false;tray.Dispose();timer.Dispose();base.ExitThreadCore();}
  [DllImport("user32.dll")]private static extern bool EnumWindows(EnumWindowsProc callback,IntPtr extraData);
  [DllImport("user32.dll")]private static extern bool IsWindowVisible(IntPtr hWnd);
  [DllImport("user32.dll",CharSet=CharSet.Unicode)]private static extern int GetWindowText(IntPtr hWnd,StringBuilder text,int maxCount);
  [DllImport("user32.dll",SetLastError=true)]private static extern bool SetWindowPos(IntPtr hWnd,IntPtr insertAfter,int x,int y,int cx,int cy,uint flags);
  private delegate bool EnumWindowsProc(IntPtr hWnd,IntPtr lParam);
 }
}