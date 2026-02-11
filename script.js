const PASSWORD = "october102025";

const audio = document.getElementById("bgm");
const musicBtn = document.getElementById("musicBtn");
let playing = false;

audio.loop = true;
audio.volume = 0.9;

musicBtn.onclick = () => {
  if(!playing){
    audio.play().catch(()=>{});
    musicBtn.innerText = "🔇 Pause Music";
  } else {
    audio.pause();
    musicBtn.innerText = "🔊 Play Music";
  }
  playing = !playing;
};

function unlock(){
  const value = document.getElementById("pass").value
    .toLowerCase()
    .replace(/\s+/g,"");

  if(value === PASSWORD){
    document.getElementById("lock").classList.remove("active");
    document.getElementById("letter").classList.add("active");

    audio.play().catch(()=>{});
    playing = true;
    musicBtn.innerText = "🔇 Pause Music";

    loadLetter();
    startRoses();
  } else {
    document.getElementById("error").innerText = "Not this one 🤍";
  }
}

function loadLetter(){
  const content = `
Aruu,

October 10, 2025 was not loud.
It did not shake the world.
But it shifted something permanent inside me.

You chose me that day.

Not knowing everything.
Not having guarantees.
Just trusting what your heart felt.

And I chose you back —
not impulsively,
not blindly,
but steadily.

Since then,
I have seen your strength.
I have seen your softness.
I have seen the parts of you that learned to survive.

And none of it made me step back.
It made me stay firmer.

I am not here to rush your healing.
I am not here to demand your past.
I am not here to claim your wounds.

I am here to remain.

If silence comes,
I will stay.

If fear returns,
I will not disappear.

If darkness reaches,
it will not find you alone.

I am choosing you —
with patience,
with respect,
without pressure.

If love has ever felt unstable before —
let this be steady.
If love has ever felt conditional —
let this stay.

Always.
`;

  document.getElementById("letterContent").innerHTML =
    content.split("\n\n").map(p=>`<p>${p}</p>`).join("")
    +
    `
    <div class="final-image">
      <img src="rose.png" alt="rose">
      <div class="final-text">
        There are parts of you the world never protected.<br><br>
        You don’t have to carry them alone anymore.<br><br>
        If love ever felt unsafe —<br>
        let this be slow.<br>
        Let this be steady.<br>
        Let this stay.<br><br>
        I’m not asking you to leap.<br>
        I’m standing here — close enough that you don’t have to be afraid.<br><br>
        Always.<br><br>
        And if the night ever reaches for you again, it will find me already there.
      </div>
    </div>
    `;
}

function startRoses(){
  setInterval(()=>{
    const r=document.createElement("div");
    r.className="rose";
    r.innerText="🌹";
    r.style.left=Math.random()*100+"vw";
    r.style.animationDuration=(28+Math.random()*15)+"s";
    document.body.appendChild(r);
    setTimeout(()=>r.remove(),45000);
  },3500);
}
