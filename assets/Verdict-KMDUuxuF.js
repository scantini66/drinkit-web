import{$n as e,Qn as t,ot as n,st as r}from"./index-C-PRTtF2.js";import{a as i,i as a,l as o,n as s,o as c,r as l,s as ee,t as u}from"./parts-B8AgIR3K.js";import{r as te}from"./Grid-BnsyHVCU.js";var d=e(),f=t();function p(e,t,n,r){let i=n.used[t]??[],a=Array.from({length:e},(e,t)=>t),o=a.filter(e=>!i.includes(e)),s=o.length?i:[];o.length||(o=a.filter(t=>e<2||t!==i[i.length-1]));let c=o[Math.min(o.length-1,Math.floor(r()*o.length))];return{index:c,deck:{used:{...n.used,[t]:[...s,c]}}}}function ne(e){let t=e.filter(e=>e.answer).length,n=e.length-t,r=t===n?`tie`:t>n?`yes`:`no`;return{yes:t,no:n,majority:r,wrong:r===`tie`?[]:e.flatMap((e,t)=>e.bet===(r===`yes`)?[]:[t])}}function m(e){let t=e=>e.trim().toLowerCase(),n=new Set;return e.map(e=>{let r=e;for(let i=2;n.has(t(r));i++)r=`${e.trim()} ${i}`;return n.add(t(r)),r})}var h=[`soft`,`spicy`],g=e=>e.replace(/ ([?!:;»])/g,`\xA0$1`).replace(/« /g,`«\xA0`),_=(e,t=!1)=>e.trim().split(`
`).map(e=>t?g(e.trim()):e.trim()),re={en:{soft:_(`
Pineapple belongs on a pizza.
Cereal counts as a soup.
A hot dog is a sandwich.
The milk goes in the bowl before the cereal.
Mornings are better than evenings.
I would rather be too cold than too hot.
I set at least three alarms to get out of bed.
I have rewatched the same series more than twice.
Sunday evening is the saddest hour of the week.
I read the last page of a book before the middle.
Answering a message two days later is perfectly fine.
Voice messages are better than texts.
Cats are better than dogs.
I talk to my plants, my pets or my car.
Knowing the ending does not ruin a film.
I would pick a beach holiday over a mountain one.
I sing in the shower, loudly.
Sequels are rarely better than the original.
I have laughed at a joke I did not understand.
Dancing in the kitchen counts as exercise.
Breakfast is the best meal of the day.
I would rather cook than wash up.
I have pretended to love a gift.
I check my phone during a meal with friends.
I could give up sweets, but never cheese.
I fold my socks instead of throwing them in the drawer.
Winter beats summer.
I own a drawer full of cables that fit nothing.
I always take the stairs over the lift.
I have sung along to a song in a language I do not speak.
I would last longer than most people on a survival show.
Camping is just sleeping badly outdoors.
Ketchup goes with everything.
If a film has not hooked me in twenty minutes, I stop it.
I am always the one who arrives early.
I would rather be famous than rich.
Group chats cause me more stress than fun.
I can fold a fitted sheet without any help.
I have looked up a word I was too embarrassed to ask the meaning of.
I would take a nap over a big party.
Autumn is the best season.
Everybody should know how to dance one song without looking lost.
This month, I bought something I did not need.
A rainy day beats a sunny one.
I judge people a little by their playlists.
I use far too many emojis.
`),spicy:_(`
I have looked at an ex's profile this week.
I have a celebrity crush I would rather not name.
I have kept an ex's number, just in case.
A first date should be dinner, not a coffee.
I have sent a message to the wrong person and had to live with it.
Texting first is a green flag.
I have used work as an excuse to dodge a date.
I have faked a laugh on a first date.
I have a playlist for when love goes wrong.
I would date a colleague.
Love at first sight is real.
I have flirted to get something I wanted.
I can tell within one minute if a date will go well.
I have said "I love you" before I truly meant it.
I have ghosted someone.
I check who watched my stories.
Dating a friend's ex is off limits.
I have kissed someone on a first date.
I would rather be single than in a so-so relationship.
I have typed a flirty message and deleted it ten times.
I have had a crush on someone who did not know my name.
I look through someone's social media before I meet them.
I have lied about how many exes I have.
A long distance relationship can work.
I have cried at a film on a date.
I have been caught dancing alone in my room.
I have called someone by the wrong name.
I pick my outfit to impress, not to be comfortable.
I still keep a gift from an ex.
I have read a message that was not meant for me.
I have replayed a conversation in my head for hours.
I would go on a blind date if my friends chose the person.
I have a secret nickname for someone who does not know it.
I sniff my clothes to decide if I can wear them again.
I have waved at someone who was waving at somebody else.
I have had a giggling fit in a serious moment and could not stop.
I have worn the same outfit three days in a row.
I have typed "haha" without laughing at all.
I have lied to leave a party early.
I would rather get a love letter than a text.
I have been jealous of a friend's relationship.
I would tell a friend if their partner flirted with me.
I check my reflection in every window I walk past.
I have texted "almost there" while still at home.
I am the first to say sorry after an argument.
I have a type, and I know it.
I take twenty photos to post one.
`)},fr:{soft:_(`
L’ananas sur une pizza, c’est une bonne idée.
Les céréales, c’est une soupe.
Un hot-dog, c’est un sandwich.
Le lait se verse dans le bol avant les céréales.
Je préfère le matin au soir.
Je préfère avoir trop froid que trop chaud.
Je mets au moins trois réveils pour me lever.
J’ai déjà regardé trois fois la même série.
Le dimanche soir est le pire moment de la semaine.
Je lis la fin d’un livre avant d’en être au milieu.
Répondre à un message deux jours plus tard, c’est normal.
Je préfère les vocaux aux messages écrits.
Les chats valent mieux que les chiens.
Je parle à mes plantes, à mon chat ou à ma voiture.
Connaître la fin d’un film, ça ne gâche rien.
Je choisis la plage plutôt que la montagne.
Je chante sous la douche, à fond.
Les suites sont rarement meilleures que le tout premier film.
J’ai déjà ri à une blague que je n’avais pas comprise.
Danser dans la cuisine, ça compte comme du sport.
Le petit-déjeuner est le meilleur repas de la journée.
Je préfère cuisiner plutôt que faire la vaisselle.
J’ai déjà fait semblant d’adorer un cadeau.
Je regarde mon téléphone pendant un repas entre amis.
Je pourrais me passer de dessert, mais jamais de fromage.
Je plie mes chaussettes au lieu de les jeter dans le tiroir.
L’hiver, c’est mieux que l’été.
J’ai un tiroir plein de câbles qui ne servent à rien.
Je prends toujours l’escalier plutôt que l’ascenseur.
J’ai déjà chanté à tue-tête dans une langue que je ne parle pas.
Je tiendrais plus longtemps que la plupart des gens dans une émission de survie.
Le camping, c’est dormir mal dehors.
Le ketchup va avec tout.
Si un film ne me plaît pas au bout de vingt minutes, j’arrête.
C’est toujours moi qui arrive en avance.
Je préfère être célèbre que riche.
Les conversations de groupe me stressent plus qu’elles ne m’amusent.
Je sais plier un drap-housse sans aide.
J’ai déjà cherché le sens d’un mot que j’avais honte de demander.
Je préfère une sieste à une grande soirée.
L’automne est la meilleure saison.
Tout le monde devrait savoir danser un morceau sans avoir l’air perdu.
Ce mois-ci, j’ai acheté un truc dont je n’avais pas besoin.
Un jour de pluie vaut mieux qu’un jour de grand soleil.
Je juge un peu les gens sur leurs playlists.
Je mets beaucoup trop d’émojis dans mes messages.
`,!0),spicy:_(`
J’ai jeté un œil au profil de mon ex cette semaine.
J’ai un faible pour une célébrité que je n’oserais pas nommer.
J’ai gardé le numéro d’un ex, au cas où.
Un premier rendez-vous, ça doit être un dîner, pas un café.
J’ai déjà envoyé un message à la mauvaise personne, et j’ai dû assumer.
Écrire en premier, c’est un bon signe.
J’ai déjà prétexté du travail pour esquiver un rendez-vous.
J’ai déjà fait semblant de rire à un premier rendez-vous.
J’ai une playlist pour quand l’amour tourne mal.
Je sortirais avec un collègue ou une collègue.
Le coup de foudre, ça existe.
J’ai déjà flirté pour obtenir quelque chose.
En une minute, je sais si un rendez-vous va bien se passer.
J’ai déjà dit « je t’aime » avant de le penser vraiment.
J’ai déjà ghosté quelqu’un.
Je regarde qui a vu mes stories.
Sortir avec l’ex d’un ami, c’est interdit.
J’ai déjà embrassé quelqu’un dès le tout premier rendez-vous.
Je préfère être célibataire qu’être dans une histoire moyenne.
J’ai écrit un message de drague et je l’ai effacé dix fois.
J’ai déjà eu un faible pour quelqu’un qui ne connaissait même pas mon prénom.
Je fouille les réseaux de quelqu’un avant de le rencontrer.
J’ai déjà menti sur mon nombre d’ex.
Une relation à distance, ça peut marcher.
J’ai déjà pleuré devant un film pendant un rendez-vous.
J’ai déjà dansé dans ma chambre en pensant que personne ne me voyait.
J’ai déjà confondu deux prénoms en appelant quelqu’un.
Je choisis ma tenue pour plaire, pas pour être à l’aise.
Je garde encore un cadeau d’un ex.
J’ai déjà lu un message qui ne m’était pas destiné.
J’ai déjà rejoué une discussion dans ma tête pendant des heures.
J’irais à un rendez-vous à l’aveugle si mes amis choisissaient la personne.
J’ai donné un surnom secret à quelqu’un qui ne le sait pas.
Je renifle mes vêtements pour savoir si je peux les remettre.
J’ai déjà fait coucou à quelqu’un qui saluait une autre personne.
J’ai déjà eu un fou rire dans un moment sérieux, impossible de m’arrêter.
J’ai déjà porté la même tenue trois jours de suite.
J’ai déjà écrit « haha » sans rire du tout.
J’ai déjà menti pour quitter une soirée plus tôt.
Je préfère recevoir une lettre d’amour plutôt qu’un message.
J’ai déjà envié la relation d’un de mes proches.
Je préviendrais un ami si son partenaire me draguait.
Je vérifie mon reflet dans toutes les vitrines.
J’ai déjà écrit « j’arrive » en étant encore chez moi.
Je suis le premier ou la première à m’excuser après une dispute.
J’ai un type, et je le sais.
Je prends vingt photos pour en publier une.
`,!0)}},ie={en:{title:`Verdict`,rules:`One statement, and everybody answers yes or no. Nobody has to answer, and nobody has to drink.`,mode:`Way to play`,modeLoud:`Out loud`,modeLoudNote:`The phone lies on the table. Everyone answers out loud at the same time.`,modeMajority:`Guess the majority`,modeMajorityNote:`Pass the phone. Answer in secret, and bet on what most will say.`,levelSoft:`Soft`,levelSoftNote:`Fit for any group, from friends to family.`,levelSpicy:`Spicy`,levelSpicyNote:`Dating, flirting and small embarrassments. Never explicit.`,level:`Level`,changeLevel:`Change the level`,noDrink:`No drinking forfeits`,noDrinkNote:`Every forfeit becomes one without alcohol.`,notDrinking:`Does not drink / drives`,players:`Players`,morePlayers:`Add a player`,fewerPlayers:`Remove a player`,playerN:`Player {n}`,nameOf:`Name of player {n}`,start:`Start`,go:`Start the countdown`,skip:`Another statement`,count:`Countdown`,answerTitle:`Yes or no?`,loudRule:`The smaller camp takes one sip. Equal camps: nobody.`,loudRuleFree:`The smaller camp strikes a silly pose. Equal camps: nobody.`,orElse:`Or:`,next:`Next statement`,forfeit:`One sip`,forfeitFree:`Strike a silly pose for five seconds`,pass:`Pass the phone to {name}`,me:`I am {name}`,yourAnswer:`Your answer`,mostSay:`Most will say`,yes:`Yes`,no:`No`,confirm:`Confirm`,majorityYes:`Most said yes`,majorityNo:`Most said no`,tie:`Tie: nobody gets a forfeit`,nobodyWrong:`Everybody guessed right: no forfeit`,wrongTitle:`Wrong bet`,setup:`Back to setup`,close:`Close`},fr:(e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e,g(t)])))({title:`Verdict`,rules:`Une phrase, et tout le monde répond oui ou non. Personne n’est obligé de répondre, ni de boire.`,mode:`Façon de jouer`,modeLoud:`À voix haute`,modeLoudNote:`Le téléphone reste sur la table. Tout le monde répond à voix haute, en même temps.`,modeMajority:`Devine la majorité`,modeMajorityNote:`Le téléphone circule. Réponds en secret et parie sur ce que dira la majorité.`,levelSoft:`Soft`,levelSoftNote:`Pour tous les groupes, entre amis comme en famille.`,levelSpicy:`Épicé`,levelSpicyNote:`Rencontres, flirt et petites gênes. Jamais explicite.`,level:`Niveau`,changeLevel:`Changer de niveau`,noDrink:`Sans gages à boire`,noDrinkNote:`Chaque gage est remplacé par une version sans alcool.`,notDrinking:`Ne boit pas / conduit`,players:`Joueurs`,morePlayers:`Ajouter un joueur`,fewerPlayers:`Retirer un joueur`,playerN:`Joueur {n}`,nameOf:`Nom du joueur {n}`,start:`C’est parti`,go:`Lancer le compte à rebours`,skip:`Une autre phrase`,count:`Compte à rebours`,answerTitle:`Oui ou non ?`,loudRule:`Le plus petit camp a une gorgée à prendre. Égalité : personne.`,loudRuleFree:`Le plus petit camp prend une pose rigolote. Égalité : personne.`,orElse:`Ou :`,next:`Phrase suivante`,forfeit:`Une gorgée`,forfeitFree:`Prends une pose rigolote pendant cinq secondes`,pass:`Passe le téléphone à {name}`,me:`Je suis {name}`,yourAnswer:`Ta réponse`,mostSay:`La majorité dira`,yes:`Oui`,no:`Non`,confirm:`Valider`,majorityYes:`La majorité a dit oui`,majorityNo:`La majorité a dit non`,tie:`Égalité : personne n’a de gage`,nobodyWrong:`Tout le monde a deviné juste : pas de gage`,wrongTitle:`Mauvais pari`,setup:`Retour aux réglages`,close:`Fermer`})},v=r(),y={soft:`levelSoft`,spicy:`levelSpicy`},ae=Math.random;function b({onExit:e}){let{s:t}=n(),r=ie[t.lang],[g,_]=(0,d.useState)(`setup`),[b,x]=(0,d.useState)(`loud`),[S,oe]=(0,d.useState)(h[0]),[C,w]=(0,d.useState)(!1),[T,se]=(0,d.useState)(4),[E,ce]=(0,d.useState)(()=>Array(10).fill(``)),[D,O]=(0,d.useState)(()=>Array(10).fill(!1)),[k,le]=(0,d.useState)([]),[A,j]=(0,d.useState)(0),[M,N]=(0,d.useState)([]),[P,F]=(0,d.useState)(),[I,L]=(0,d.useState)(),[R,z]=(0,d.useState)(!1),[B,V]=(0,d.useState)(3),[H,U]=(0,d.useState)({used:{}}),[ue,de]=(0,d.useState)(0),W=ee(`${g}:${A}`),G=(0,d.useRef)(null);(0,d.useEffect)(()=>{g===`show`&&G.current?.focus({preventScroll:!0})},[g]),c(e);let K=e=>re[t.lang][e],q=(e,t=H)=>{let n=p(K(e).length,e,t,ae);U(n.deck),de(n.index)},fe=()=>{q(S),z(!1),b===`loud`?_(`show`):(le(m(o(E.slice(0,T),e=>i(r.playerN,{n:String(e+1)})))),N([]),j(0),_(`pass`))},pe=()=>{q(S),N([]),j(0),_(`pass`)},me=e=>{oe(e),z(!1),q(e)},J=()=>{let e=[...M,{answer:!!P,bet:!!I}];N(e),F(void 0),L(void 0),e.length<k.length?(j(e.length),_(`pass`)):_(`reveal`)};(0,d.useEffect)(()=>{if(g!==`count`)return;let e=setTimeout(()=>{B>1?V(B-1):_(`answer`)},1e3);return()=>clearTimeout(e)},[g,B]);let he=K(S)[ue],Y=ne(M),X=(0,v.jsx)(`div`,{className:`grp-levels grp-pair`,role:`group`,"aria-label":r.level,children:h.map(e=>(0,v.jsxs)(`button`,{type:`button`,"data-level":e,"aria-pressed":S===e,onClick:()=>me(e),children:[(0,v.jsx)(`b`,{children:r[y[e]]}),(0,v.jsx)(`small`,{children:r[`${y[e]}Note`]})]},e))}),Z=(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)(`button`,{ref:G,type:`button`,className:`grp-pill`,"data-level-pill":!0,"aria-expanded":R,"aria-label":r.changeLevel,onClick:()=>z(!R),children:[(0,v.jsx)(`span`,{children:r.level}),(0,v.jsx)(`b`,{children:r[y[S]]})]}),R&&X]}),Q=(e,t,n,i)=>(0,v.jsxs)(`div`,{className:`grp-ask`,children:[(0,v.jsx)(`h3`,{children:e}),(0,v.jsx)(`div`,{role:`group`,"aria-label":e,children:[!0,!1].map(e=>(0,v.jsx)(`button`,{type:`button`,...t===`answer`?{"data-answer":e?`yes`:`no`}:{"data-bet":e?`yes`:`no`},"aria-pressed":n===e,onClick:()=>i(e),children:e?r.yes:r.no},String(e)))})]}),$=(0,v.jsx)(`p`,{className:`grp-card`,"data-statement":!0,children:he});return(0,f.createPortal)((0,v.jsx)(`div`,{className:`arc grp`,role:`dialog`,"aria-modal":`true`,"aria-label":r.title,"data-verdict":!0,"data-step":g,children:(0,v.jsxs)(`div`,{className:`arc-frame grp-frame`,children:[(0,v.jsx)(u,{title:r.title,close:r.close,onExit:e}),g===`setup`&&(0,v.jsx)(`form`,{className:`grp-form`,onSubmit:e=>{e.preventDefault(),fe()},children:(0,v.jsxs)(l,{foot:(0,v.jsx)(`button`,{type:`submit`,className:`primary`,"data-start":!0,children:r.start}),children:[(0,v.jsx)(s,{picto:(0,v.jsx)(te,{game:`verdict`}),title:r.title,rules:r.rules,heading:W}),(0,v.jsx)(`h3`,{className:`grp-h grp-choice`,"data-choice-label":!0,children:r.mode}),(0,v.jsxs)(`div`,{className:`grp-levels grp-pair`,role:`group`,"aria-label":r.mode,children:[(0,v.jsxs)(`button`,{type:`button`,"data-mode":`loud`,"aria-pressed":b===`loud`,onClick:()=>x(`loud`),children:[(0,v.jsx)(`b`,{children:r.modeLoud}),(0,v.jsx)(`small`,{children:r.modeLoudNote})]}),(0,v.jsxs)(`button`,{type:`button`,"data-mode":`majority`,"aria-pressed":b===`majority`,onClick:()=>x(`majority`),children:[(0,v.jsx)(`b`,{children:r.modeMajority}),(0,v.jsx)(`small`,{children:r.modeMajorityNote})]})]}),(0,v.jsx)(`h3`,{className:`grp-h grp-choice`,"data-choice-label":!0,children:r.level}),X,b===`majority`&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)(`div`,{className:`grp-line`,children:[(0,v.jsx)(`span`,{children:r.players}),(0,v.jsx)(a,{n:T,min:3,max:10,set:se,label:r.players,more:r.morePlayers,fewer:r.fewerPlayers,children:(0,v.jsx)(`b`,{"data-players":!0,"aria-live":`polite`,children:T})})]}),(0,v.jsx)(`div`,{className:`grp-names`,children:Array.from({length:T},(e,t)=>(0,v.jsxs)(`div`,{className:`grp-row`,children:[(0,v.jsx)(`input`,{value:E[t],maxLength:16,autoComplete:`off`,autoCapitalize:`words`,enterKeyHint:`done`,placeholder:i(r.playerN,{n:String(t+1)}),"aria-label":i(r.nameOf,{n:String(t+1)}),onChange:e=>ce(E.map((n,r)=>r===t?e.target.value:n))}),(0,v.jsx)(`button`,{type:`button`,className:`grp-sober`,"data-sober":t,"aria-pressed":D[t],onClick:()=>O(D.map((e,n)=>n===t?!e:e)),children:r.notDrinking})]},t))})]}),(0,v.jsxs)(`button`,{type:`button`,className:`grp-switch`,"data-nodrink":!0,"aria-pressed":C,onClick:()=>w(!C),children:[(0,v.jsx)(`b`,{children:r.noDrink}),(0,v.jsx)(`small`,{children:r.noDrinkNote})]})]})}),g===`show`&&(0,v.jsxs)(l,{center:!0,foot:(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(`button`,{type:`button`,className:`primary`,"data-go":!0,onClick:()=>{V(3),_(`count`)},children:r.go}),(0,v.jsx)(`button`,{type:`button`,"data-skip":!0,onClick:()=>q(S),children:r.skip})]}),children:[Z,$]}),g===`count`&&(0,v.jsx)(l,{center:!0,children:(0,v.jsxs)(`div`,{role:`group`,"aria-label":r.count,children:[(0,v.jsx)(`h2`,{ref:W,tabIndex:-1,className:`sr-only`,children:r.count}),(0,v.jsx)(`b`,{className:`grp-ticks`,"data-count":!0,role:`status`,"aria-live":`polite`,children:(0,v.jsx)(`span`,{children:B},B)})]})}),g===`answer`&&(0,v.jsxs)(l,{center:!0,foot:(0,v.jsx)(`button`,{type:`button`,className:`primary`,"data-next":!0,onClick:()=>{q(S),_(`show`)},children:r.next}),children:[(0,v.jsx)(`h2`,{ref:W,tabIndex:-1,className:`grp-big`,children:r.answerTitle}),$,(0,v.jsxs)(`div`,{className:`grp-rule`,"data-rule":!0,children:[!C&&(0,v.jsx)(`p`,{children:r.loudRule}),(0,v.jsxs)(`p`,{className:`grp-swap`,"data-rule-free":!0,children:[!C&&(0,v.jsx)(`b`,{className:`grp-or`,children:r.orElse}),` `,r.loudRuleFree]})]})]}),g===`pass`&&(0,v.jsxs)(l,{center:!0,foot:(0,v.jsx)(`button`,{type:`button`,className:`primary`,"data-me":!0,onClick:()=>_(`vote`),children:i(r.me,{name:k[A]})}),children:[(0,v.jsx)(`h2`,{ref:W,tabIndex:-1,className:`grp-big`,children:i(r.pass,{name:k[A]})}),A===0&&M.length===0&&Z]}),g===`vote`&&(0,v.jsxs)(l,{center:!0,foot:(0,v.jsx)(`button`,{type:`button`,className:`primary`,"data-confirm":!0,disabled:P===void 0||I===void 0,onClick:J,children:r.confirm}),children:[(0,v.jsx)(`h2`,{ref:W,tabIndex:-1,className:`grp-who`,children:k[A]}),$,(0,v.jsxs)(`div`,{className:`grp-asks`,children:[Q(r.yourAnswer,`answer`,P,F),Q(r.mostSay,`bet`,I,L)]})]}),g===`reveal`&&(0,v.jsxs)(l,{center:!0,foot:(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(`button`,{type:`button`,className:`primary`,"data-next":!0,onClick:pe,children:r.next}),(0,v.jsx)(`button`,{type:`button`,"data-setup":!0,onClick:()=>_(`setup`),children:r.setup})]}),children:[$,(0,v.jsxs)(`p`,{className:`grp-tally`,children:[(0,v.jsxs)(`span`,{children:[r.yes,` `,(0,v.jsx)(`b`,{"data-yes":!0,children:Y.yes})]}),(0,v.jsxs)(`span`,{children:[r.no,` `,(0,v.jsx)(`b`,{"data-no":!0,children:Y.no})]})]}),(0,v.jsx)(`h2`,{ref:W,tabIndex:-1,className:`grp-verdict`,"data-majority":Y.majority,children:Y.majority===`tie`?r.tie:Y.majority===`yes`?r.majorityYes:r.majorityNo}),Y.majority!==`tie`&&!Y.wrong.length&&(0,v.jsx)(`p`,{className:`grp-sub`,children:r.nobodyWrong}),Y.wrong.length>0&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(`h3`,{className:`grp-h`,children:r.wrongTitle}),(0,v.jsx)(`ul`,{className:`grp-votes grp-wrong`,"data-wrong":!0,children:Y.wrong.map(e=>{let t=D[e]||C;return(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`b`,{children:k[e]}),` `,!t&&(0,v.jsx)(`span`,{children:r.forfeit}),` `,(0,v.jsxs)(`small`,{children:[!t&&(0,v.jsx)(`b`,{className:`grp-or`,children:r.orElse}),` `,r.forfeitFree]}),` `]},e)})})]})]})]})}),document.body)}export{b as Verdict};