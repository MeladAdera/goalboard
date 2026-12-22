// Ported from the single-file prototype (prototype/index.html). Typing is loose for now.
import { on } from "../audio";
import { tape } from "../board/canvas";
import { clock, wallpaper } from "../scene/stage";
import { save } from "../state";
import { board, drag } from "../ui/editor";
import { midnight } from "../ui/midnight";
import { show } from "../ui/overlays";

export const en={sound:"Room sounds",eye:"Wish Room · {Y}",t0:"Say goodbye to {Y} in a way that suits you",p0:"A small room with a tree, a candle, a board and an envelope. Let go of your year, pin up your dreams for {N}, and write yourself a letter that reaches you in a year.",b0:"Light the tree",b0b:"Turn on the light",
gx:{pre:{t:"Merry Christmas",s:d=>`${d} until Christmas, and the year is saying goodbye gently`},eve:{t:"Christmas Eve",s:"Tonight is the night. May it be a sweet one"},day:{t:"Merry Christmas",s:"Wishing you a year full of good things"},post:{t:"Season's greetings",s:"A new year is close. Let it start here"},ny:{t:"Happy New Year",s:"Hello {N}"},
  days:n=>n==1?"One day":`${n} days`},hint:"Drag to look around, scroll to zoom in, click anything that glows",hintTouch:"Swipe to look around, pinch to zoom, tap anything that glows",
t1:"What will you leave behind?",p1:"A fear, a habit, a hurt, something that no longer fits you. Write it, and let the candle take it.",ph1:"I'm leaving behind…",b1:"Let it go",afterFare:"Lighter already. The board on the wall is next",
t2:"One word for {N}",p2:"The word you'll come back to when you feel lost. It goes at the top of your board.",ph2:"Or write your own",b2:"Pin it to the board",
empty:"Add your first photo or wish below, then drag it anywhere",rot:"Tilt",front:"To front",del:"Remove",tphoto:"Photos",tlib:"Library",tnote:"Wish",tquote:"Quote",b3:"Hang it on the wall",afterBoard:"There it is on the wall. The envelope is waiting when you're ready",
slib:"Pick from the library",snote:"Write your wish by hand",ph3:"Visit grandma every Friday",pin:"Pin it",squote:"Words to keep in sight",close:"Close",sdeco:"Little touches",
t4:"A letter to you, a year from now",p4:"We'll send it back to you in a year. Tell yourself what you hope for and what to remember.",ph4:"Dear me in {N}…",b4:"Seal the letter",afterLetter:"Sealed. The clock is close to midnight",
mBoard:"The board",mPanel:"Whole panel",pHint:"Drag anything from the board onto the cork around it, or back",exHide:"Remove the ready-made examples",exShow:"Bring back the examples",snap:"Photo",cSrcP:"Whole panel",cSrcB:"Board only",rOrig:"As it is",rStory:"Story",rPost:"Post",rSq:"Square",cropHint:"Drag and pinch the picture to frame it",share:"Share",down:"Save image",shooting:"Taking the photo…",mshare:"Crop & share",phMail:"Your email",mailNote:"Optional: add your email and we'll send the letter back to you in a year. Nothing else.",privacy:"What we keep",eMail:"That email doesn't look right",eSlow:"Too many letters in a short time, try again in a bit",eServer:"We couldn't save the letter right now. Try again, or clear the email to keep it on this device only",sealing:"Saving…",delLink:"Delete it",saved:m=>`Your letter is saved and will reach ${m} in a year.`,long:"Long-press the image to save it as your wallpaper",again:"Start over",back:"Back to the room",tag:"Made by a developer celebrating Christmas in code 🎄",
e1:"Write something small first",e2:"Pick a word or write one",e3:"Write your wish first",e4:"Write at least one line",hello:"Hello {N}",hsub:w=>`Your year is called “${w}”. This is how your board stays in sight every day.`,year:"{N}",seal:"{n2}",nogl:"Your device can't show the 3D room, but you can continue with the buttons below",
hs:{candle:"The candle",board:"The board",letter:"The envelope",clock:"The clock"},hsd:{candle:"Let go of {Y}",board:"Pin your dreams",letter:"A letter to you",clock:"Midnight"},
th:{cream:"Cream",blush:"Blush",xmas:"Festive red",cork:"Cork",navy:"Navy"},deco:{rbow:"Velvet bow",bow:"Satin bow",bauble:"Bauble",cane:"Candy cane",flake:"Snowflake",star:"Gold star",holly:"Holly",lights:"Tiny lights",merry:"Festive sticker",stk:"{N} sticker",washi:"Heart tape"},merry:"Merry & Bright",gift:["You opened a gift: the festive sticker is in your library","You opened a gift: this year is yours, no rush","You opened a gift: the best is still coming"],
words:["Peace","Growth","Courage","Balance","Love","Begin","Patience","Gratitude"],
lib:{travel:"Travel",family:"Family",health:"Health",study:"Learning",love:"Love",money:"Abundance",faith:"Faith",home:"Home",self:"Me first"},
quotes:["What's meant for you will find you","Make yourself a priority","Slow down, everything blooms on time","This year I'll be gentler with myself","Big dreams start with small steps","A warm home and a quiet heart"]};
