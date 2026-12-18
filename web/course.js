const parseCourse = text=>text.split('\n#\n').map(block=>{
 const rows=block.split('\n').map(row=>row.split('|'))
 const [title,mission,img,goal]=rows.shift()
 return {title,mission,img,goal,terms:rows.slice(0,5),cases:rows.slice(5,8),quiz:rows.slice(8,13),ticket:rows[13]}
})

const englishCourse=parseCourse(`Inside a computer|The missing component|1|Trace a keystroke from your keyboard to the screen.
Input device|A keyboard sends a signal when you press a key. The computer must receive that signal before it can show a letter.
Motherboard|This board connects components. Its sockets and ports carry signals between the processor, memory and devices.
Processor|The CPU runs instructions. A text editor uses it to turn key events into changes in your document.
Graphics processor|The GPU prepares images for display. It can be built into a processor or sit on a separate card.
Output device|A monitor shows the result. It needs both power and a video signal. A working power light confirms only the first.
A monitor shows “No signal” but you hear the startup sound. What do you check first?|Video cable and selected input|Reinstall graphics drivers first|The monitor has power. Check how the picture reaches it.
Only the built-in keyboard fails. What would help isolate the fault?|Try a known working USB keyboard|Reinstall the text editor immediately|A second input device lets you compare two paths into the same app.
A USB mouse works in another port. What have you learned?|The original connection needs testing|The mouse is definitely broken|Changing one thing at a time narrows down the cause.
Which device supplies input?|Microphone|Speaker|It captures sound for the computer.
What connects internal parts?|Motherboard|Monitor|The board carries signals between components.
What executes program instructions?|CPU|Video cable|The processor performs the operations.
What prepares frames for display?|GPU|Keyboard|Graphics hardware handles the image.
Which test isolates a suspect cable?|Swap only the cable|Replace the entire setup|A single change makes the result meaningful.
Maya · Design|My new desk screen stays black. The computer sounds normal.|Display|Power on • HDMI 1 selected • signal on HDMI 2|Keyboard|USB connected • input received|Select HDMI 2|Replace the keyboard|Restart the design app|The picture is back. The monitor was listening to the wrong input.
#
CPU & memory|The frozen laptop|16|Find out why a computer slows down when you open more apps.
CPU|The central processing unit runs instructions. A video export can keep it busy even if you have plenty of free memory.
Core|A core is a processing unit within a CPU. Multiple cores let the computer work on several streams of instructions at once.
RAM|Random access memory holds active data. Its contents disappear when power is lost. Save important edits to storage.
Process|A running instance of a program uses resources. One browser can have several processes for its tabs and extensions.
Paging|When RAM is tight, the system may move memory pages to disk. Frequent transfers can make switching apps feel slow.
An export uses 98% CPU. Memory has room. Which action helps other work now?|Pause the export|Close an idle low-CPU tab|Pausing work frees processor time.
RAM is almost full. Several large documents have edits. What comes first?|Save edits before closing unused apps|Force a shutdown|Unsaved work may exist only in memory.
Your laptop feels slow. How do you distinguish CPU pressure from memory pressure?|Compare usage in Task Manager|Check total storage capacity|Look at both measurements while the slowdown is happening.
Which resource loses data without power?|RAM|SSD|Working memory is temporary.
What is a running program instance called?|Process|Folder|The operating system tracks processes.
What can multiple cores do?|Run work in parallel|Store files permanently|Cores execute instructions.
Which reading suggests memory pressure?|7.9 of 8 GB RAM used with heavy paging|20% CPU usage alone|Look for a full working area and frequent transfers.
Why can paging feel slow?|Disk access takes longer than RAM access|It changes the monitor resolution|Moving data adds waiting time.
Noah · Media|Switching apps takes ages. The export is optional and can be resumed.|Task Manager|CPU 99% • export 94% • RAM 43%|Storage|62 GB free • healthy|Pause the export|Delete old photos|Disconnect Wi-Fi|Switching apps is smooth again. The export can resume after the call.
#
Storage & files|Running out of space|9|Make space for a project without losing your only copy.
Storage|A drive keeps data after power is removed. An SSD uses flash memory while a hard drive uses spinning platters.
File|A file holds data under a name. Changing the extension from .jpg to .pdf does not convert the contents.
Path|A path tells you where a file lives. Documents/May/report.pdf and Documents/June/report.pdf are different locations.
Capacity|Drive capacity is the total space. Subtract used space to estimate what is free. An installer may need extra temporary space.
Backup|A backup is a separate recoverable copy. Verify it before removing an original. A synced deletion can affect every connected device.
A 6 GB file will not fit in 4 GB of free space. What should you inspect?|Large files sorted by size|Open browser tabs|Closing tabs frees memory, but you need persistent space.
Two files have the same name. Can you delete one?|Compare paths and contents first|Yes, names guarantee identical data|Names alone cannot identify duplicates.
Your only thesis copy is on a laptop. What protects against drive failure?|Make and verify a separate backup|Rename the file|A second name on the same drive will not survive its failure.
What survives a normal power-off?|Saved file on SSD|Unsaved text in RAM|Storage retains saved data.
What identifies a location?|Path|File size|A path includes the folders leading to a file.
A 64 GB drive holds 50 GB. Approximately how much is free?|14 GB|50 GB|Subtract used space from capacity.
How do you convert an image to PDF?|Export it as PDF|Change the suffix|Export rewrites the data in another format.
How do you test a backup?|Restore and open a copy|Look at its icon|Recovery is the purpose of a backup.
Ada · Research|I need 8 GB free for a data import. Keep all original research files.|Files|3 GB free • verified redundant installer 7 GB • raw data 18 GB|Task Manager|Memory 52% • CPU 14%|Remove the redundant installer and empty its trash|Delete the raw data|Close the spreadsheet|10 GB free. The import fits and the originals are intact.
#
Operating systems|The crashed application|14|Recover from a frozen app while protecting other work.
Operating system|The OS manages hardware, files and running programs. Windows, Linux and macOS are examples.
Application|An app performs a user task. A stalled app can stop responding even while the operating system works normally.
Driver|A driver helps the OS communicate with hardware. If a device stops working after an update, check its status and approved driver.
Permission|Permissions control actions like reading or editing a file. Ask for the smallest level of access your work needs.
Recovery|After an app closes unexpectedly, it may offer an autosaved draft. Open it and compare versions before saving over anything.
A large file is still loading and the progress bar moves. What now?|Give it time|Immediately end the process|Slow work can look like a crash. Look for progress first.
One app stays frozen after waiting. Other apps respond. What is the narrowest intervention after trying a normal close?|End only the stuck app if data loss is acceptable|Restart everything|Forced closure can lose edits. Keep unrelated work open.
A shared document says view only. What should you do?|Request edit access from the owner|Disable system protections|The owner controls what changes are allowed.
What manages hardware resources?|Operating system|Text document|The OS coordinates resources.
What helps the OS use a printer?|Driver|Wallpaper|A driver bridges software and hardware.
What does read-only allow?|Viewing|Overwriting|Reading and editing are separate rights.
What is at risk when forcing an app to close?|Unsaved changes|The monitor cable|The process may end before writing to disk.
Which sign points to a single-app issue?|Other apps work normally|Nothing responds anywhere|Working apps narrow the scope.
Eli · Sales|Slides stopped responding. My notes in another app are unsaved. The deck is saved.|Task Manager|Slides stalled 12 min • normal close failed • Notes responding|Files|Deck saved • backup verified|End Slides only and reopen the deck|Force a full reboot|Close Notes without saving|Slides reopened from the saved file. Notes are still open.
#
Networks & internet|Connected, but offline|7|Separate a local Wi-Fi connection from access to the internet.
Wi-Fi|Wi-Fi links a device to a nearby wireless network. Full signal bars say little about the network’s connection to the wider internet.
Router|A router forwards traffic between networks. At home it usually serves as your gateway to the internet.
IP address|A network uses numerical addresses to deliver data. A device can have a local address even during an internet outage.
DNS|The Domain Name System looks up records for names. For a website it can return the IP address a browser needs.
Latency|Latency measures delay. A long wait for each response can make a call feel awkward even when downloads are fast.
One laptop is offline but nearby devices work on the same Wi-Fi. Where do you start?|Check that laptop’s connection|Reset the whole office router|Compare scope before disrupting other users.
The router responds but every device has lost outside access. What should you check?|The internet uplink and provider status|Only one laptop’s browser settings|The shared route beyond the local network is suspect.
An external test address responds but name lookups time out. What is the strongest lead?|DNS service|Local Wi-Fi signal strength|Basic reachability is working. The failed step is name resolution.
What forwards traffic between networks?|Router|Monitor|A gateway routes traffic outward.
What does DNS look up for a website?|Address records|Screen dimensions|Names help humans find network destinations.
Do Wi-Fi bars prove internet access?|No|Yes|They show a local radio link.
What measures network delay?|Latency|Disk capacity|Delay is often measured in milliseconds.
Which is an IPv4 address?|192.0.2.8|example.org|IPv4 uses four numbers in dotted decimal notation.
Sam · Library|My laptop connects to Wi-Fi but no sites open. Everyone else is online.|Terminal|Gateway OK • outside address OK • DNS timeout • manual resolver offline|Wireless|Campus Wi-Fi • strong signal • IP assigned|Restore the approved automatic DNS setting|Restart the campus router|Reset the browser cache|Name lookups succeed again. The laptop can reach the library site.
#
How websites work|The website is down|6|Follow a page request from the address bar to the server.
Client|A browser acts as a client. It reads a URL, finds the host and requests resources like a page or image.
Server|A server receives requests and sends responses. It might read a file or ask a database for information.
HTTP|HTTP defines requests and responses. HTTPS adds encryption and checks the identity of the server for the domain.
Status code|A response carries a number. 200 means success, 404 means a resource was not found and 500 indicates a server error.
Cache|A cache keeps copies for reuse. Reloading with a fresh copy can help when a browser still shows an old version.
The homepage loads but an old bookmark returns 404. What do you check?|The current link in the site menu|Reset the network adapter|A response arrived. The specific path may have changed.
All users receive 500 after a release. What is useful to the site team?|Report the path, time and status|Clear all local caches before reporting|A server error needs investigation on the service side.
A fresh browser shows the new logo. Your usual one shows the old one. What is worth testing?|Reload a fresh copy|Restart the web server|A cached copy may explain the difference.
Who requests the page?|Client|Monitor|The browser sends the request.
Which status means success here?|200|404|200 indicates a successful response.
What does 404 mean?|Resource not found|Wi-Fi disconnected|The server replied about a missing resource.
What does HTTPS protect?|Data in transit|Accuracy of page content|Encryption cannot guarantee truthful information.
What stores copies for reuse?|Cache|Address bar|Copies can save a round trip.
Iris · Events|The schedule link in our newsletter fails. Please find a working link.|Browser|/agenda → 404 • / → 200 • menu /schedule → 200|Terminal|DNS OK • gateway OK|Replace /agenda with /schedule|Ask all visitors to clear their cache|Restart the server|The new link returns 200 and opens the schedule.
#
Databases|The missing record|4|Find the right entry without changing the underlying data.
Table|A relational database organizes related data into tables. A Students table could contain one entry for each student.
Row|A row is one record. In a Students table it can hold a student’s number, name and enrollment status together.
Column|A column holds one attribute such as name. The values in that column follow the same data type rules.
Primary key|A primary key uniquely identifies each row. Two people can share a name, so a unique student ID is safer.
Query|SELECT reads data. In SELECT name FROM students WHERE id = 7, FROM picks the table and WHERE keeps only matching rows.
Two students share a name. How should you find the correct record?|Use the verified student ID|Pick the first name match|A unique key disambiguates matching names.
The list shows active students only. A graduate is missing. What first?|Review the status filter|Create another record|Hidden rows may still exist.
You need names only. Which query limits the returned fields?|SELECT name FROM students|SELECT * FROM students|The star requests every column.
What represents one student?|Row|Column|A row groups attributes for one record.
What represents one attribute?|Column|Table|A column holds one kind of value.
Which key uniquely identifies a row?|Primary key|First name|A primary key must be unique.
Which clause filters rows?|WHERE|FROM|WHERE applies a condition.
Which command reads records?|SELECT|DELETE|SELECT retrieves data.
Kai · Admissions|Student 103 is missing from my active list. Please check their status without editing it.|Records|Active filter on • 101 active • 102 active • 103 archived|Files|Last backup verified yesterday|Include archived rows and look up ID 103|Create another student 103|Change all statuses to active|Record 103 is visible as archived. No data was changed.
#
Digital security|The suspicious email|5|Recognize a suspicious request and choose a safe response.
Phishing|A message can impersonate a trusted person to obtain information or trigger a payment. Pressure to act fast is a reason to pause.
Domain|In help@campus.example the domain follows the @ sign. A familiar display name can hide an unexpected address.
Password manager|A password manager creates and stores unique passwords. If it does not recognize a familiar sign-in page, check the address independently.
MFA|Multi-factor authentication adds another proof of identity. Deny unexpected prompts and never send a one-time sign-in code to someone.
Reporting|Report suspicious messages through the approved channel. If you entered credentials, contact security immediately and change them through the official service.
A director requests urgent payment to a new account. What comes first?|Verify via a known phone number|Reply to the same email for confirmation|An independent channel avoids trusting the suspicious sender.
An unexpected sign-in approval appears. What do you do?|Deny and report it|Approve it to clear the alert|Someone else may be trying to sign in.
You entered your password on a fake site. What now?|Notify security and reset it via the official site|Wait for a second email|Prompt action limits exposure. Follow the response team’s guidance.
Can a sender display name be misleading?|Yes|No|Check the actual address too.
Which password strategy limits reuse?|Unique passwords per service|One shared password|A breach of one service should not unlock another.
Who should receive a one-time login code in chat?|Nobody|Anyone claiming to be support|Codes are for your own sign-in.
Which is an independent check?|Call the official directory number|Use the number in the suspicious message|Use a source you already trust.
Does an encrypted page guarantee an honest sender?|No|Yes|A fake site can have its own valid certificate.
Zoe · Finance|Someone claiming to be IT wants my sign-in code. I have not replied.|Mail|IT Desk <help@campus-check.example> • Send your code in 5 minutes|Directory|Official IT domain campus.example • Staff never request codes|Report the message and withhold the code|Forward the code to the sender|Approve the unexpected sign-in|Security received the report. No code was shared.`)
