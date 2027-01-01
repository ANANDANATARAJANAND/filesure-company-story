Take-home project

A company’s story

Send it by
Friday, 1 January at 11:59 pm India time
2 days left
What to send

1
Live page
2
GitHub repository
3
AI chats
4
Video
Send my project
Questions? Reply to the project email and our team will help.

1
The project
2
Send your work
A company’s story
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the Send your work tab by Friday, 1 January at 11:59 pm India time.

The task: tell a company’s story
Companies file forms every year, and the raw list is hard to read. Build a page that turns one made-up company’s filings into a story a business owner understands in a minute. It should:

Show what happened to the company, year by year
Show how revenue and profit changed
Find the problems hidden in the data, and tell the reader how you handled them
Make it work as well on a phone as on a laptop
Download the filings (JSON)

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

How clear and pleasant it is to use, the first time, with no instructions
Layout, typography, spacing and colour
How it looks and works on a phone as well as on a laptop
What it shows when the input is empty, wrong, or very long
What to send
Live link to the page. It must open for anyone, without signing in.
Code repository. A public GitHub link, with all your code pushed.
Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
Without the AI chats and the video, the project is not reviewed.

The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

What you built. Open the page and use it, the way a customer would.
How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
The decisions you made. What did you choose, and why? What did you decide against?
How you steered the AI. What did you ask for, and where did you have to change its direction?
What the AI got wrong. Show us a real example.
How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.

The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

What we look at
Does it work? We know every problem we put in the data. We’ll check which ones you found.
Is it well designed? Would a first-time visitor understand it and enjoy it?
How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
Do you understand what you built? Can you explain it simply?
Send my project. nned to deisng for this project


I designed the FileSure company story on 
 and 
. It leads with the fictional company’s headline numbers, then shows five years of revenue, profit, and filing highlights. The chart leaves FY22 blank rather than treating missing financials as zero, and the data notes explain which records were excluded and why.

I also designed 
. The JSON download is shown in the design; downloading and deployment aren’t implemented.

From here, I can outline build and data validation rules or design an accessible financial table.

ok but it not easy for user to navaiagte make a more navaition with inerataive deisng aspect rataio for mobile and all djimension device are diffrent based on that dont just keep all cocntent aligne it properly

I’ll review the current layouts, then add clearer navigation and adapt the content for different screen sizes.

I’ll make Overview, Financials, and Filings easier to find, and adapt the layout for narrow phones, tablets, and desktops instead of just shrinking the same page.


I split the report into four clickable sections: Overview, Financials, Filings, and Data notes. Each screen size has its own layout, not just a scaled copy:

 uses a sidebar and places the chart and figures side by side.
 uses top tabs and gives the chart the full content width.
 keep the bottom tabs visible while the report scrolls.
Try the 
 
 to jump straight to the year-by-year story. The navigation works in the Figma prototype; JSON download is still visual only.

From here, I can connect the data recovery states or review one-minute navigation on each device.

ok where is uplaod button .

There’s no upload button in the prototype yet. The top-right Download JSON button is for exporting the demo filings, not importing your own.

If you want users to try their own data, I’d put Upload filings next to Download JSON on desktop and tablet, and add a full-width Upload filings button near the top of the 
.

GIVE SKIP GUID TOUR DESING


I added an optional three-step guided tour for 
 and 
. It shows where to find financial results, the filing timeline, and explanations for missing data.

Open it from 
 
 in the Overview header. Every step has a 
 
 button that returns you to the report immediately.

As a next step, I can design the filings upload flow.

WHEN WEBSISTE LOADS TOUR GUID TO COME AUATOMAAICLT LIEK APPS

I’ll make the tour open automatically when the prototype starts, while keeping Skip tour and the manual replay button.

The guided tour now opens automatically when you start a fresh Figma prototype session on desktop, tablet, or phone. Skip tour closes it, and it won’t pop up again while you navigate. You can still reopen it manually from the header.

Try the 
 
 in Present mode. This is set up in the prototype, not on a live website.