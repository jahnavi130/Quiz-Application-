const questions = [
 {category:"JAVA BASICS",q:"Which keyword is used to create an object in Java?",o:["class","new","this","static"],a:1,h:"It is a keyword used with a constructor to create an object."},
 {category:"COLLECTIONS",q:"Which interface is the root of the Java Collection Framework?",o:["Map","List","Collection","Set"],a:2,h:"It is the common parent interface for List, Set and Queue."},
 {category:"ARRAYLIST",q:"Which statement about ArrayList is correct?",o:["It stores only unique values","It maintains insertion order","It cannot grow","It stores key-value pairs"],a:1,h:"Think about whether elements stay in the order they were added."},
 {category:"HASHMAP",q:"Which data structure stores data as key-value pairs?",o:["ArrayList","HashMap","Stack","Queue"],a:1,h:"The name contains the word 'Map'."},
 {category:"ARRAYLIST",q:"Which method adds an element to an ArrayList?",o:["put()","push()","add()","insertKey()"],a:2,h:"This method is also used by many other Collection types."},
 {category:"HASHMAP",q:"Which method is commonly used to retrieve a value from a HashMap?",o:["get()","find()","read()","value()"],a:0,h:"It takes a key as its argument."},
 {category:"JAVA BASICS",q:"Which class is commonly used to read keyboard input in the PPT project?",o:["Printer","Scanner","Random","SystemReader"],a:1,h:"It belongs to the java.util package."},
 {category:"COLLECTIONS",q:"Which collection allows duplicate elements and preserves insertion order?",o:["HashSet","ArrayList","TreeSet","HashMap"],a:1,h:"It is a resizable list."},
 {category:"HASHMAP",q:"Can a HashMap contain duplicate keys?",o:["Yes, any number","No, keys are unique","Only two","Only string keys"],a:1,h:"Adding the same key again replaces its previous value."},
 {category:"JAVA BASICS",q:"Which tool is required to compile and run Java programs?",o:["JDK","HTML","MySQL","Photoshop"],a:0,h:"The project PPT specifies JDK 17 or later."}
];
const $ = id => document.getElementById(id);
const screens = ["welcomeScreen","rulesScreen","quizScreen","resultScreen"];
let player="", order=[], index=0, score=0, hearts=3, streak=0, correct=0, wrong=0, selected=null, halvesUsed=false, lightsUsed=false, locked=false;
function show(id){screens.forEach(s=>$(s).classList.toggle("hidden",s!==id));}
$("startForm").addEventListener("submit",e=>{e.preventDefault();player=$("playerName").value.trim();if(!player)return;show("rulesScreen");});
$("beginBtn").addEventListener("click",startQuiz);
function startQuiz(){
 order=[...questions.keys()].sort(()=>Math.random()-.5);index=0;score=0;hearts=3;streak=0;correct=0;wrong=0;halvesUsed=false;lightsUsed=false;
 $("playerLabel").textContent=player;show("quizScreen");renderQuestion();
}
function renderQuestion(){
 selected=null;locked=false;const q=questions[order[index]];
 $("questionCount").textContent=`${index+1} / ${questions.length}`;$("score").textContent=score;
 $("hearts").textContent="♥ ".repeat(hearts).trim()||"—";$("streak").textContent=streak;
 $("progressBar").style.width=`${(index/questions.length)*100}%`;
 $("category").textContent=q.category;$("pointsLabel").textContent="+100 points";$("questionText").textContent=q.q;
 $("hintText").textContent="";$("nextBtn").textContent="Submit answer";$("nextBtn").disabled=true;
 $("halvesBtn").disabled=halvesUsed;$("lightsBtn").disabled=lightsUsed;
 const wrap=$("options");wrap.innerHTML="";
 q.o.forEach((option,i)=>{const b=document.createElement("button");b.className="option";b.innerHTML=`<span class="letter">${"ABCD"[i]}</span><span></span>`;b.querySelector("span:last-child").textContent=option;b.addEventListener("click",()=>selectOption(i));b.dataset.index=i;wrap.appendChild(b);});
}
function selectOption(i){if(locked)return;selected=i;document.querySelectorAll(".option").forEach((b,n)=>b.classList.toggle("selected",n===i));$("nextBtn").disabled=false;}
$("halvesBtn").addEventListener("click",()=>{
 if(halvesUsed||locked)return;halvesUsed=true;$("halvesBtn").disabled=true;
 const q=questions[order[index]],wrongOptions=q.o.map((_,i)=>i).filter(i=>i!==q.a);
 wrongOptions.sort(()=>Math.random()-.5).slice(0,2).forEach(i=>{const b=document.querySelector(`.option[data-index="${i}"]`);if(b){b.disabled=true;b.style.visibility="hidden";}});
 $("hintText").textContent="Halves hint used: two incorrect options have been removed.";
});
$("lightsBtn").addEventListener("click",()=>{
 if(lightsUsed||locked)return;lightsUsed=true;$("lightsBtn").disabled=true;
 $("hintText").textContent="✦ Hint: "+questions[order[index]].h;
});
$("nextBtn").addEventListener("click",()=>{
 if(selected===null||locked)return;locked=true;const q=questions[order[index]],buttons=[...document.querySelectorAll(".option")];
 buttons.forEach((b,i)=>{b.disabled=true;if(i===q.a)b.classList.add("correct");if(i===selected&&i!==q.a)b.classList.add("wrong");});
 if(selected===q.a){correct++;streak++;const bonus=Math.min(streak*20,100);score+=100+bonus;$("hintText").textContent=`Correct! +${100+bonus} points (includes ${bonus} bonus).`;}
 else{wrong++;hearts=Math.max(0,hearts-1);streak=0;$("hintText").textContent=`Not quite. Correct answer: ${q.o[q.a]}. One heart used.`;}
 $("score").textContent=score;$("hearts").textContent="♥ ".repeat(hearts).trim()||"—";$("streak").textContent=streak;
 $("nextBtn").textContent=(hearts===0||index===questions.length-1)?"View results":"Next question →";
 $("nextBtn").disabled=false;$("nextBtn").onclick=advance;
});
function advance(){ $("nextBtn").onclick=null;if(hearts===0||index===questions.length-1){finishQuiz();return;}index++;renderQuestion();}
function finishQuiz(){
 $("progressBar").style.width="100%";show("resultScreen");
 const accuracy=Math.round(correct/questions.length*100);
 $("resultTitle").textContent=hearts===0?"Keep practising!":"Well played, "+player+"!";
 $("resultMessage").textContent=hearts===0?"Your hearts ran out. Review the answers and try again.":"You completed the quiz. Great effort!";
 $("finalScore").textContent=score;$("correctCount").textContent=correct;$("wrongCount").textContent=wrong;$("accuracy").textContent=accuracy+"%";
 const records=JSON.parse(localStorage.getItem("quizSparkScores")||"[]");
 records.push({name:player,score,correct,when:Date.now()});records.sort((a,b)=>b.score-a.score);const top=records.slice(0,5);
 localStorage.setItem("quizSparkScores",JSON.stringify(top));
 $("leaderboard").innerHTML=top.map((r,i)=>`<div class="rank-row"><span>${["🥇","🥈","🥉","4.","5."][i]} ${escapeText(r.name)}</span><strong>${r.score} pts</strong></div>`).join("");
}
function escapeText(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
$("playAgainBtn").addEventListener("click",startQuiz);
$("homeBtn").addEventListener("click",()=>show("welcomeScreen"));
