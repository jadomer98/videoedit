# Finds a visible Windows file dialog ("Open", class #32770) and optionally fills in a file path and presses Open.
# usage: powershell -File find-open-dialog.ps1 [-Path "C:\...\photo.png"] [-WaitSec 10]
param([string]$Path = "", [int]$WaitSec = 10)
Add-Type @"
using System; using System.Text; using System.Runtime.InteropServices; using System.Collections.Generic;
public static class W {
  public delegate bool EnumProc(IntPtr h, IntPtr l);
  [DllImport("user32.dll")] public static extern bool EnumWindows(EnumProc f, IntPtr l);
  [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr h);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern int GetClassName(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern int GetWindowText(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr h, out uint pid);
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
  public static List<string> Dialogs() {
    var r = new List<string>();
    EnumWindows((h, l) => {
      if (!IsWindowVisible(h)) return true;
      var c = new StringBuilder(256); GetClassName(h, c, 256);
      if (c.ToString() != "#32770") return true;
      var t = new StringBuilder(256); GetWindowText(h, t, 256); uint pid; GetWindowThreadProcessId(h, out pid);
      r.Add(h.ToInt64() + "|" + pid + "|" + t.ToString()); return true; }, IntPtr.Zero);
    return r;
  }
}
"@
$end = (Get-Date).AddSeconds($WaitSec)
do {
  $found = [W]::Dialogs() | Where-Object {
    $p = [int]($_.Split("|")[1]); try { (Get-Process -Id $p -ErrorAction Stop).ProcessName -eq "chrome" } catch { $false }
  }
  if ($found) { break }
  Start-Sleep -Milliseconds 400
} while ((Get-Date) -lt $end)
if (-not $found) { "NO_DIALOG"; exit 0 }
$first = @($found)[0]; "DIALOG $first"
if ($Path) {
  $h = [IntPtr]([long]$first.Split("|")[0])
  [void][W]::SetForegroundWindow($h); Start-Sleep -Milliseconds 500
  Add-Type -AssemblyName System.Windows.Forms
  Set-Clipboard -Value $Path
  [System.Windows.Forms.SendKeys]::SendWait("%n")        # Alt+N = the "File name" box
  Start-Sleep -Milliseconds 300
  [System.Windows.Forms.SendKeys]::SendWait("^a^v")
  Start-Sleep -Milliseconds 400
  [System.Windows.Forms.SendKeys]::SendWait("{ENTER}")
  "FILLED"
}
