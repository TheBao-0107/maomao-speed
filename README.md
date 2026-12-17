# maomao-speed
a tool to change the time of the game maomao in https://lolitalibrary.com/maomao/#，一款用于加速《猫国建设者》游戏中的时间的工具
Kittens Game Speed-up v1.0 | A Local-Time Utility for *Kittens Game*
Target URL: https://lolitalibrary.com/maomao/#
﻿
【First-time Setup】
1. Extract the entire contents of the ZIP file. Open "开始使用.html" (Getting Started.html) using the desktop version of Chrome or Edge.
2. Drag the green "猫国倍速" (Kittens Game Speed-up) button onto your browser's bookmark bar. (Make sure to drag the button itself, not the instruction page.)
If your bookmark bar is hidden, press Ctrl + Shift + B (Windows/Linux) or ⌘ + Shift + B (Mac) to show it.
3. Open the game URL (provided above) in the same browser profile you normally use to play the game. 
It is recommended to back up your save file first via "Options → Export → File" (or "Options → Export" if using the English interface).
4. While on the game tab, click the "猫国倍速" bookmark you just saved. By default, "1×" will appear in the bottom-right corner; click "2×" to begin speeding up the game. 
Wait a few seconds to see the "Measured Speed," or observe the in-game calendar and resource accumulation. In the future, you only need to click the bookmark—there is no need to reopen the instruction page.
﻿
【If You Cannot Drag the Bookmark】
Chrome: Open the "Bookmark Manager," click the ⋮ icon in the top-right corner, and select "Import bookmarks."
Edge: Open your "Favorites," select "Import favorites" from the "More" menu, and set the source to an HTML bookmark file.
Select the file named "备用-导入书签.html" (Backup-Import Bookmarks.html) from the extracted ZIP folder—do *not* select "开始使用.html."
Locate "猫国倍速" within your favorites or the "Imported" folder, and move it to your bookmark bar.
﻿
【Running and Stopping】
· 1× = No additional speed-up; 2× / 5× / 10× = The target speed multiplier. It is recommended to start with 2×.
· "Measured Speed" reflects the game's tick rate observed over the last few seconds; it may not always match the selected multiplier exactly. When first loading a save, it may briefly display "—". · Clicking the "−" icon in the top-right corner or pressing the `Esc` key while the panel is active will collapse it, while the speed multiplier remains in effect. You can expand the panel again by clicking its small tab or the bookmark itself.
· The tool does not advance the game state while the game is paused or when you switch to a different browser tab. Upon returning, the previously selected speed multiplier will resume, but the time elapsed while the tab was inactive will not be "caught up."
· Clicking "Reset to Normal Speed ​​& Close" will immediately exit the tool. Refreshing or closing the game page will also stop the tool; it will not re-enable automatically.
· To remove the tool: Disable it via the panel, then delete the browser bookmark. No software uninstallation is required.

【Save Files & Scope】
This tool does not modify save data, alter system time, access your account, or initiate any network requests. It simply triggers the game’s native update steps more frequently within the current page. Resource production, consumption, seasonal changes, and events will all progress accordingly. Auto-saves are still handled by the game itself and may trigger more frequently. Setting the speed to 1× or disabling the tool will not roll back your game progress. The tool cannot accelerate "read-only" save previews.
It is not intended for manipulating offline earnings or server-side time; features calculated based on real-world time will not be accelerated proportionally. Please use this only with your personal save files.

【Troubleshooting】
· Bookmark opens the instruction page instead: You likely bookmarked the instruction page itself. Please delete that bookmark and re-import the tool by following the "If you cannot drag the bookmark" instructions.
· Panel not visible: Ensure you are using a desktop browser on the correct game page. Do not use this within in-app browsers (e.g., inside chat apps) or read-only preview modes. If the panel is collapsed, it will appear in the bottom-right corner. If your browser’s security policy blocks script-based bookmarks, the tool will not function; please do not alter your security settings to bypass this.
· Stuck on "Waiting for game to load": First, verify that the game is running normally and the in-game calendar is advancing. Try reloading the page, then click the bookmark again.
· No noticeable effect: Check if the game is paused or if the tab is currently in the foreground. The game’s own "per second" production figures may not necessarily update; rely on the "Measured Speed" shown in the panel and the in-game calendar instead. If you are using a large save file or playing on a low-performance device and cannot reach the target speed, please select a lower speed setting. · If the game appears incompatible or behaves unexpectedly after an update: Select "Restore Original Speed ​​and Close" (恢复原速并关闭), then refresh the page to resume normal play. Avoid repeated trial-and-error attempts on the same save file.
﻿
【Included Files】
Start Here.html          A visual guide (open locally; includes a button you can drag to your browser's bookmark bar)
Instructions.txt         This file
Backup-ImportBookmarks.html  For use exclusively with your browser's bookmark import menu
SourceCode/maomao-speed.js  The human-readable source code for the bookmark; no need to install or execute this file
﻿
An unofficial, fan-made tool. Verified on the desktop version of Chrome for this game—tested with save-slot switching, game pausing, tab switching, closing, and refreshing.
