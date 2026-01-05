// ===== BODY STYLE =====
document.body.style.margin = "0";
document.body.style.fontFamily = "Arial, sans-serif";

// ===== HEADER =====
const header = document.createElement("header");
header.style.cssText =
  "background:#2196F7; color:white; padding:15px; display:flex; flex-direction:column; align-items:center; position:relative; z-index:10;";

// MENU BUTTON
const menuBtn = document.createElement("button");
menuBtn.textContent = "☰";
menuBtn.style.cssText =
  "font-size:22px; background:none; border:none; color:white; cursor:pointer; align-self:flex-start; position:relative; z-index:20;";

// TITLE
const title = document.createElement("h1");
title.textContent = "My JavaScript Website";
title.style.cssText = "margin:10px 0; text-align:center; font-size:26px;";

// TOP NAV
const topNav = document.createElement("nav");
topNav.style.cssText = "display:flex; gap:30px; justify-content:center;";

const navItems = ["Home", "Service", "About", "Contact"];
navItems.forEach(text => {
  const a = document.createElement("a");
  a.textContent = text;
  a.href = "#";
  a.style.cssText =
    "color:white; font-size:18px; text-decoration:none; font-weight:bold; cursor:pointer;";
  
  a.addEventListener("click", () => {
    closeSidebar();
    if (text === "Home") showHome();
    if (text === "Service") showService();
    if (text === "About") showAbout();
    if (text === "Contact") showContact();
  });
  
  topNav.appendChild(a);
});

// BUILD HEADER
header.appendChild(menuBtn);
header.appendChild(title);
header.appendChild(topNav);
document.body.appendChild(header);

// ===== SIDEBAR =====
const sidebar = document.createElement("div");
sidebar.style.cssText =
  "position:fixed; top:0; left:-220px; width:220px; height:100%; background:#0d2b45; padding-top:60px; transition:0.3s; z-index:5;";
document.body.appendChild(sidebar);

// STATE
let isOpen = false;

// MENU CONTENT
const menuTitle = document.createElement("h2");
menuTitle.textContent = "MENU";
menuTitle.style.cssText = "color:white; text-align:center;";
sidebar.appendChild(menuTitle);

const sidebarItems = ["HOME", "SERVICE", "ABOUT US", "CONTACT US"];
sidebarItems.forEach(text => {
  const a = document.createElement("a");
  a.textContent = text;
  a.href = "#";
  a.style.cssText =
    "display:block; color:white; padding:12px; font-size:17px; text-decoration:none; cursor:pointer;";
  a.addEventListener("click", () => {
    closeSidebar();
    if (text === "HOME") showHome();
    if (text === "SERVICE") showService();
    if (text === "ABOUT US") showAbout();
    if (text === "CONTACT US") showContact();
  });
  sidebar.appendChild(a);
});

// ===== CONTENT =====
const content = document.createElement("div");
content.style.padding = "20px";
document.body.appendChild(content);

// ===== SIDEBAR FUNCTIONS =====
function openSidebar() {
  sidebar.style.left = "0px";
  isOpen = true;
}

function closeSidebar() {
  sidebar.style.left = "-220px";
  isOpen = false;
}

menuBtn.addEventListener("click", () => {
  if (isOpen) closeSidebar();
  else openSidebar();
});

// ===== HOME FUNCTION (DOM + slide/fade) =====
function showHome() {
  content.innerHTML = "";

  const wrap = document.createElement("div");
  wrap.style.cssText =
    "max-width:900px;margin:30px auto;padding:35px;border-radius:18px;background:linear-gradient(135deg,#e3f2fd,#ffffff);box-shadow:0 15px 35px rgba(0,0,0,0.15);transform:translateY(50px);opacity:0;transition:all 0.7s ease;";
  setTimeout(() => {
    wrap.style.transform = "translateY(0)";
    wrap.style.opacity = "1";
  }, 50);

  const title = document.createElement("h1");
  title.textContent = "Welcome to My JavaScript DOM Website";
  title.style.textAlign = "center";
  title.style.color = "#0d47a1";

  const sub = document.createElement("p");
  sub.textContent =
    "Website-kan waa Single Page Application (SPA) lagu dhisay JavaScript DOM oo kaliya, iyadoo aan la isticmaalin HTML static iyo file css oo banaanka ah dhamaan waxay kuwada diyaarsan yihiin hal file javascript ah";
  sub.style.textAlign = "center";
  sub.style.fontSize = "15px";

  const cardBox = document.createElement("div");
  cardBox.style.cssText =
    "display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:18px; margin-top:25px;";

  const cards = [
    { icon: "", text: "wax ka baro sida loo sameeyo  JavaScript DOM" },
    { icon: "", text: "Create Elements dynamically or interactive" },
    { icon: "", text: "Events & Navigation" },
    { icon: "", text: "Chapter 7, 8, 9 Examples" },
    { icon: "", text: "DOM Manipulation:waxaa lagu sameeye document.createElement() iyo appendChild()  " },
    { icon: "", text: "Project Objective: Ujeeddada mashruucan waa in la fahmo JavaScript DOM" }

  ];

  cards.forEach(c => {
    const card = document.createElement("div");
    card.style.cssText =
      "background:white; padding:18px; border-radius:14px; box-shadow:0 8px 18px rgba(0,0,0,0.1); transition: transform 0.3s;";
    card.onmouseover = () => (card.style.transform = "translateY(-6px)");
    card.onmouseout = () => (card.style.transform = "translateY(0)");

    const h = document.createElement("h3");
    h.textContent = c.icon + " " + c.text;

    card.appendChild(h);
    cardBox.appendChild(card);
  });

  const btnBox = document.createElement("div");
  btnBox.style.cssText =
    "margin-top:30px; display:flex; gap:15px; justify-content:center;";

  const serviceBtn = document.createElement("button");
  serviceBtn.textContent = "View Services";
  serviceBtn.style.cssText =
    "padding:12px 22px; border-radius:8px; border:none; cursor:pointer; font-size:16px; background:#2196F3; color:white;";
  serviceBtn.onclick = showService;

  const contactBtn = document.createElement("button");
  contactBtn.textContent = "Contact Me";
  contactBtn.style.cssText =
    "padding:12px 22px; border-radius:8px; border:none; cursor:pointer; font-size:16px; background:#4CAF50; color:white;";
  contactBtn.onclick = showContact;

  btnBox.appendChild(serviceBtn);
  btnBox.appendChild(contactBtn);

  const footer = document.createElement("p");
  footer.textContent = "Designed & Developed by Fardoso Cali ibraahim";
  footer.style.cssText =
    "margin-top:35px; text-align:center; font-style:italic; color:#555;";

  wrap.appendChild(title);
  wrap.appendChild(sub);
  wrap.appendChild(cardBox);
  wrap.appendChild(btnBox);
  wrap.appendChild(footer);

  content.appendChild(wrap);
}
// ===== FUNCTION ABOUT ME (FARDOWZA CALI IBRAAHIM) =====
function showAbout() {
  content.innerHTML = "";

  // ===== MAIN BOX =====
  const box = document.createElement("div");
  box.style.cssText = `
    max-width:850px;
    margin:40px auto;
    padding:40px;
    background: linear-gradient(135deg, #ffffff, #e3f2fd);
    border-radius:25px;
    box-shadow:0 15px 35px rgba(0,0,0,0.2);
    display:flex;
    gap:30px;
    flex-wrap:wrap;
  `;

  // ===== PROFILE IMAGE =====
  const img = document.createElement("img");
  img.src = "fardowza.jpeg";
  img.style.cssText = `
    width:220px;
    height:220px;
    object-fit:cover;
    border-radius:50%;
    border:5px solid #2196F3;
  `;
  box.appendChild(img);

  // ===== INFO BOX =====
  const infoBox = document.createElement("div");
  infoBox.style.flex = "1";

  const title = document.createElement("h2");
  title.textContent = "Student Profile";
  title.style.cssText = `
    font-size:32px;
    color:#0d47a1;
    border-bottom:2px solid #2196F3;
    display:inline-block;
    margin-bottom:15px;
  `;
  infoBox.appendChild(title);

  // ===== STUDENT INFO =====
  const studentInfo = [
    { label: "Full Name", value: "Fardowza Cali Ibraahim" },
    { label: "University", value: "Jazeera University" },
    { label: "Student ID", value: "CS-1501021" },
    { label: "Department", value: "Computer Science" },
    { label: "Class", value: "B15A" },
    { label: "Phone", value: "0614695524" },
    { label: "Email", value: "Fardosocali320@gmail.com" }
  ];

  studentInfo.forEach(item => {
    const p = document.createElement("p");
    p.style.cssText = "margin:8px 0; font-size:18px;";

    //  EMAIL – 100% shaqeeya
    if (item.label === "Email") {
      const emailLink = document.createElement("span");
      emailLink.textContent = item.value;
      emailLink.style.cssText = `
        color:#2196F3;
        cursor:pointer;
        text-decoration:underline;
      `;

      emailLink.onclick = () => {
        window.location.href = `mailto:${item.value}`;
      };

      p.innerHTML = "<strong>Email:</strong> ";
      p.appendChild(emailLink);
    }

    //  PHONE
    else if (item.label === "Phone") {
      p.innerHTML = `<strong>Phone:</strong> 
        <a href="tel:${item.value}" style="color:#2196F3; text-decoration:underline;">
          ${item.value}
        </a>`;
    }

    //  OTHER INFO
    else {
      p.innerHTML = `<strong>${item.label}:</strong> ${item.value}`;
    }

    infoBox.appendChild(p);
  });

  // ===== SKILLS =====
  const skillTitle = document.createElement("h3");
  skillTitle.textContent = "My Skills";
  skillTitle.style.marginTop = "20px";
  infoBox.appendChild(skillTitle);

  const skills = ["HTML", "CSS", "JavaScript", "Basic Computer", "Henna Arts"];
  const skillDiv = document.createElement("div");
  skillDiv.style.display = "flex";
  skillDiv.style.flexWrap = "wrap";
  skillDiv.style.gap = "8px";

  skills.forEach(skill => {
    const span = document.createElement("span");
    span.textContent = skill;
    span.style.cssText = `
      background:#2196F3;
      color:white;
      padding:6px 14px;
      border-radius:20px;
      font-size:14px;
      font-weight:bold;
    `;
    skillDiv.appendChild(span);
  });
  infoBox.appendChild(skillDiv);

  // ===== PROJECT LINKS =====
  const linkTitle = document.createElement("h3");
  linkTitle.textContent = "Project Links";
  linkTitle.style.marginTop = "20px";
  infoBox.appendChild(linkTitle);

  const links = [
    { name: "Java Coffee", url: "https://javacoffeegarden.com/" },
    { name: "Matan Coffee", url: "https://matancafe.com/" }
  ];

  links.forEach(link => {
    const a = document.createElement("a");
    a.textContent = link.name;
    a.href = link.url;
    a.target = "_blank";
    a.style.cssText = `
      display:inline-block;
      margin-right:15px;
      margin-top:8px;
      color:#2196F3;
      border:1px solid #2196F3;
      padding:6px 12px;
      border-radius:6px;
      text-decoration:none;
      font-weight:bold;
    `;
    infoBox.appendChild(a);
  });

  box.appendChild(infoBox);
  content.appendChild(box);
}

function showContact() {
  content.innerHTML = "";

  // main container
  const box = document.createElement("div");
  box.style.cssText = `
    max-width:500px;
    margin:30px auto;
    padding:30px;
    background:#f4f6f8;
    border-radius:15px;
    box-shadow:0 10px 25px rgba(0,0,0,0.15);
    transform: translateY(-50px);
    opacity:0;
    transition: all 0.6s ease;
  `;

  // animate in
  setTimeout(() => {
    box.style.transform = "translateY(0)";
    box.style.opacity = "1";
  }, 50);

  // title
  const title = document.createElement("h2");
  title.textContent = "Contact Us";
  title.style.textAlign = "center";
  title.style.marginBottom = "20px";
  box.appendChild(title);

  // create form
  const form = document.createElement("form");
  form.style.display = "flex";
  form.style.flexDirection = "column";
  form.style.gap = "12px";

  // First Name
  const firstName = document.createElement("input");
  firstName.type = "text";
  firstName.placeholder = "First Name";
  firstName.value = "Default First";
  form.appendChild(firstName);

  // Last Name
  const lastName = document.createElement("input");
  lastName.type = "text";
  lastName.placeholder = "Last Name";
  lastName.value = "Default Last";
  form.appendChild(lastName);

  // Password
  const password = document.createElement("input");
  password.type = "password";
  password.placeholder = "Password";
  password.value = "12345";
  form.appendChild(password);

  // Re-type Password
  const rePassword = document.createElement("input");
  rePassword.type = "password";
  rePassword.placeholder = "Re-type Password";
  rePassword.value = "12345";
  form.appendChild(rePassword);

  // Send Button
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = "Send Message";
  btn.style.cssText = `
    padding:12px;
    background:#2196F3;
    color:white;
    border:none;
    border-radius:8px;
    cursor:pointer;
    margin-top:10px;
    font-size:16px;
  `;
  btn.onclick = () => {
    if(password.value !== rePassword.value){
      alert("Passwords do not match ");
    } else {
      alert(`Thank you ${firstName.value} ${lastName.value}! Your message has been sent `);
      // reset form
      firstName.value = " First name";
      lastName.value = " Last name";
      password.value = "";
      rePassword.value = "";
    }
  };

  form.appendChild(btn);
  box.appendChild(form);

  content.appendChild(box);
}


// ===== SERVICE FUNCTION (DOM) =====
function showService() {
  content.innerHTML = "";

  const container = document.createElement("div");
  container.style.cssText = `
    max-width:900px;
    margin:30px auto;
    padding:20px;
    background:#f4f6f8;
    border-radius:15px;
    box-shadow:0 8px 20px rgba(0,0,0,0.15);
    font-family:Arial;
  `;
  content.appendChild(container);

  // ===== TITLE =====
  const mainTitle = document.createElement("h2");
  mainTitle.textContent = "JavaScript Service";
  mainTitle.style.textAlign = "center";
  mainTitle.style.marginBottom = "20px";
  container.appendChild(mainTitle);

  // ===== NAV BUTTONS =====
  const nav = document.createElement("div");
  nav.style.cssText = `
    display:flex;
    justify-content:center;
    gap:15px;
    margin-bottom:25px;
  `;
  container.appendChild(nav);

  function navBtn(text, fn) {
    const b = document.createElement("button");
    b.textContent = text;
    b.style.cssText = `
      padding:10px 20px;
      border:none;
      border-radius:20px;
      cursor:pointer;
      background:#e0e0e0;
    `;
    b.onclick = () => {
      [...nav.children].forEach(x => {
        x.style.background = "#e0e0e0";
        x.style.color = "black";
      });
      b.style.background = "#090a0aff";
      b.style.color = "white";
      fn();
    };
    nav.appendChild(b);
    return b;
  }

  // ===== NAV BUTTONS =====
  navBtn("Chapter 7", showChapter7);
  navBtn("Chapter 8", showChapter8);
  navBtn("Chapter 9", showChapter9);
}

// ================= CHAPTER 7 =================
function showChapter7() {
  content.innerHTML = "";

  const container = document.createElement("div");
  container.style.cssText = `
    max-width:900px;
    margin:30px auto;
    padding:20px;
    background:#f4f6f8;
    border-radius:15px;
    box-shadow:0 8px 20px rgba(0,0,0,0.15);
    font-family:Arial;
  `;
  content.appendChild(container);

  const title = document.createElement("h2");
  title.textContent = "Chapter 7: Objects & JSON (Interactive)";
  title.style.textAlign = "center";
  container.appendChild(title);

  function addExample(name, runFn) {
    const box = document.createElement("div");
    box.style.cssText = `
      background:#fff;
      padding:15px;
      margin:20px 0;
      border-radius:10px;
      box-shadow:0 4px 12px rgba(0,0,0,.1);
    `;

    const h3 = document.createElement("h3");
    h3.textContent = name;

    const btn = document.createElement("button");
    btn.textContent = "Run Example";
    btn.style.cssText = "padding:6px 12px; cursor:pointer;";

    const res = document.createElement("pre");
    res.style.cssText = `
      background:#e8f5e9;
      padding:10px;
      margin-top:10px;
      border-radius:6px;
      white-space:pre-line;
    `;

    btn.onclick = () => res.textContent = runFn();

    box.append(h3, btn, res);
    container.appendChild(box);
  }

  // ===== EXAMPLES (RESULT ONLY) =====

  addExample("Object Creation", () => {
    const user = { name:"Fardowza", age:20, city:"Hargeysa" };
    return `Name: ${user.name}\nAge: ${user.age}\nCity: ${user.city}`;
  });

  addExample("Constructor Function", () => {
    function Student(n,a){ this.name=n; this.age=a; }
    const s = new Student("Ali",21);
    return `Student Name: ${s.name}\nAge: ${s.age}`;
  });

  addExample("Class Syntax", () => {
    class Car {
      constructor(b,y){ this.brand=b; this.year=y; }
    }
    const car = new Car("BMW",2021);
    return `Car Brand: ${car.brand}\nYear: ${car.year}`;
  });

  addExample("Modify Object", () => {
    let p = { name:"Omar", age:20 };
    p.age = 21;
    return `Name: ${p.name}\nUpdated Age: ${p.age}`;
  });

  addExample("Add Properties", () => {
    let p = { name:"Omar" };
    p.phone = "0614695524";
    p.country = "Somalia";
    return `Name: ${p.name}\nPhone: ${p.phone}\nCountry: ${p.country}`;
  });

  addExample("Object Method", () => {
    const person = {
      name: "Fardowza",
      greet() {
        return `Hello, my name is ${this.name}`;
      }
    };
    return person.greet();
  });

  addExample("for...in Loop", () => {
    const emp = { name:"Asha", age:18, salary:15 };
    let output = "";
    for (let key in emp) {
      output += `${key}: ${emp[key]}\n`;
    }
    return output.trim();
  });

  addExample("Object.entries()", () => {
    const user = { name:"Omar", age:21 };
    return Object.entries(user)
      .map(([k,v]) => `${k}: ${v}`)
      .join("\n");
  });

  addExample("Object.keys()", () => {
    const user = { name:"Omar", age:21, country:"Somalia" };
    return Object.keys(user).join("\n");
  });

  addExample("Object.values()", () => {
    const user = { name:"Omar", age:21, country:"Somalia" };
    return Object.values(user).join("\n");
  });

  addExample("JSON Creation", () => {
    const data = { name:"Fardowza", room:"402" };
    return `Name: ${data.name}\nRoom: ${data.room}`;
  });

  addExample("JSON.parse()", () => {
    const text = '{"name":"Ali","major":"Computer"}';
    const obj = JSON.parse(text);
    return `Name: ${obj.name}\nMajor: ${obj.major}`;
  });

  addExample("JSON.stringify()", () => {
    const obj = { name:"Ali", age:20 };
    return JSON.stringify(obj);
  });
}


// ================= CHAPTER 8 =================
function showChapter8() {
  content.innerHTML = "";

  const container = document.createElement("div");
  container.style.cssText = `
    max-width:900px;
    margin:30px auto;
    padding:20px;
    background:#f4f6f8;
    border-radius:15px;
    box-shadow:0 8px 20px rgba(0,0,0,0.15);
    font-family:Arial;
  `;
  content.appendChild(container);

  const title = document.createElement("h2");
  title.textContent = "Chapter 8: DOM Manipulation (Interactive)";
  title.style.textAlign = "center";
  container.appendChild(title);

  function addExample(name, fn) {
    const box = document.createElement("div");
    box.style.cssText = `
      background:#fff;
      padding:15px;
      margin:20px 0;
      border-radius:10px;
      box-shadow:0 4px 12px rgba(0,0,0,.1);
    `;

    const h3 = document.createElement("h3");
    h3.textContent = name;

    const btn = document.createElement("button");
    btn.textContent = "Run Example";
    btn.style.cssText = `
      padding:6px 12px;
      margin-top:5px;
      cursor:pointer;
      border:none;
      border-radius:8px;
      background:#2196F3;
      color:white;
    `;

    const res = document.createElement("div");
    res.style.cssText = `
      margin-top:10px;
      background:#f1f8e9;
      padding:10px;
      border-radius:8px;
      min-height:40px;
    `;

    btn.onclick = () => { res.innerHTML = ""; fn(res); };

    box.append(h3, btn, res);
    container.appendChild(box);
  }

  // ===== EXAMPLES =====
  addExample("getElementById", r => {
    const p = document.createElement("p");
    p.id = "msg1";
    p.textContent = "Hello DOM — getElementById()";
    r.appendChild(p);

    const el = document.getElementById("msg1");
    el.style.color = "red";
    el.style.fontWeight = "bold";
  });

  addExample("createElement & appendChild", r => {
    const list = document.createElement("ul");
    ["JavaScript","HTML","CSS"].forEach(x=>{
      const li = document.createElement("li");
      li.textContent = x;
      list.appendChild(li);
    });
    r.appendChild(list);
  });

  addExample("replaceChild()", r => {
    const div = document.createElement("div");
    const oldP = document.createElement("p");
    oldP.textContent = "Old Paragraph";
    const newP = document.createElement("p");
    newP.textContent = "New Paragraph (Replaced)";
    div.appendChild(oldP);
    div.replaceChild(newP, oldP);
    r.appendChild(div);
  });

  addExample("remove()", r => {
    const p = document.createElement("p");
    p.textContent = "Click to Remove Me";
    p.style.cursor = "pointer";
    p.onclick = () => p.remove();
    r.appendChild(p);
  });

  addExample("querySelector / querySelectorAll", r => {
    r.innerHTML = `<p class="item">First Paragraph</p><p class="item">Second Paragraph</p>`;
    const first = r.querySelector(".item");
    first.style.color = "blue";
    r.querySelectorAll(".item").forEach(el=>el.style.fontWeight="bold");
  });

  addExample("classList()", r => {
    const box = document.createElement("div");
    box.textContent = "Click to Toggle Highlight";
    box.style.cssText = `padding:10px; border-radius:10px; background:#eee; cursor:pointer;`;
    box.classList.add("demo-box");
    box.onclick = () => box.classList.toggle("active");
    r.appendChild(box);
  });
}

function showChapter9() {
  content.innerHTML = "";

  const app = document.createElement("div");
  app.style.cssText = `
    font-family: Arial;
    padding: 20px;
    background: white;   /* App background cad */
    min-height:100vh;
    color:black;          /* Text madow */
    max-width:1000px;
    margin:auto;
    border-radius:15px;
  `;
  content.appendChild(app);

  const title = document.createElement("h1");
  title.textContent = "Chapter 9: DOM Events & BOM Examples";
  title.style.cssText = "color:#1e3a8a; margin-bottom:15px; text-align:center;";
  app.appendChild(title);

  const makeSection = (name) => {
    const card = document.createElement("div");
    card.style.cssText = `
      background:#f0f0f0;   /* Light gray section background */
      border:1px solid #ccc;
      padding:15px;
      border-radius:10px;
      margin-bottom:15px;
      color:black;
    `;
    const h2 = document.createElement("h2");
    h2.textContent = name;
    h2.style.cssText = "font-size:18px; color:#1e40af; margin-bottom:10px;";
    card.appendChild(h2);
    app.appendChild(card);
    return card;
  };

  // CASE 1 — Click Event
  const c1 = makeSection("Case 1 — Click Event");
  const btn1 = document.createElement("button");
  btn1.textContent = "Click Me";
  btn1.style.cssText = `
    padding:10px 18px;
    border-radius:8px;
    border:none;
    background:#22c55e;
    color:white;
    cursor:pointer;
  `;
  c1.appendChild(btn1);
  const msg1 = document.createElement("p");
  msg1.style.marginTop = "10px";
  c1.appendChild(msg1);
  btn1.addEventListener("click", () => {
    msg1.textContent = "Button clicked ✔️";
  });

  // CASE 2 — onclick Example
  const c2 = makeSection("Case 2 — onclick Example");
  const btn2 = document.createElement("button");
  btn2.textContent = "Show Message";
  btn2.style.cssText = `
    padding:10px 18px;
    border-radius:8px;
    background:#2563eb;
    color:white;
    border:none;
    cursor:pointer;
  `;
  c2.appendChild(btn2);
  const msg2 = document.createElement("p");
  msg2.style.marginTop = "10px";
  c2.appendChild(msg2);
  btn2.onclick = () => {
    msg2.textContent = "Inline onclick executed 👌";
  };

  // CASE 3 — Mouse Events
  const c3 = makeSection("Case 3 — Mouseover / Mouseout");
  const box = document.createElement("div");
  box.textContent = "Hover Me";
  box.style.cssText = `
    width:140px;
    height:60px;
    background:black;
    color:white;
    display:grid;
    place-items:center;
    border-radius:10px;
    transition:0.3s;
  `;
  c3.appendChild(box);
  box.addEventListener("mouseover", () => box.style.background = "green");
  box.addEventListener("mouseout", () => box.style.background = "black");

  // CASE 4 — Focus & Blur
  const c4 = makeSection("Case 4 — Focus & Blur");
  const input4 = document.createElement("input");
  input4.placeholder = "Click then leave field";
  input4.style.cssText = `
    padding:10px;
    border-radius:8px;
    border:1px solid #64748b;
    width:220px;
  `;
  c4.appendChild(input4);
  input4.addEventListener("focus", () => input4.style.borderColor = "#38bdf8");
  input4.addEventListener("blur", () => input4.style.borderColor = "#64748b");

  // CASE 5 — Keyboard Events
  const c5 = makeSection("Case 5 — Keyboard Events");
  const keyInput = document.createElement("input");
  keyInput.placeholder = "Type something…";
  keyInput.style.cssText = `
    padding:10px;
    border-radius:8px;
    border:1px solid #64748b;
    width:220px;
  `;
  c5.appendChild(keyInput);
  const keyMsg = document.createElement("p");
  keyMsg.style.marginTop = "10px";
  c5.appendChild(keyMsg);
  keyInput.addEventListener("keydown", e => {
    keyMsg.textContent = `Key Down: ${e.key}`;
  });
  keyInput.addEventListener("keyup", e => {
    keyMsg.textContent = `Key Up: ${e.key}`;
  });

  // CASE 6 — Form Submit
  const c6 = makeSection("Case 6 — Submit Event");
  const form = document.createElement("form");
  const nameInput = document.createElement("input");
  nameInput.placeholder = "Enter name";
  nameInput.style.cssText = `
    padding:10px;
    border-radius:8px;
    border:1px solid #64748b;
  `;
  form.appendChild(nameInput);
  const saveBtn = document.createElement("button");
  saveBtn.textContent = "Save";
  saveBtn.style.cssText = `
    margin-left:10px;
    padding:8px 14px;
    border-radius:8px;
    border:none;
    background:#e11d48;
    color:white;
  `;
  form.appendChild(saveBtn);
  c6.appendChild(form);
  const formMsg = document.createElement("p");
  formMsg.style.marginTop = "10px";
  c6.appendChild(formMsg);
  form.addEventListener("submit", e => {
    e.preventDefault();
    formMsg.textContent = `Saved: ${nameInput.value}`;
  });

  // CASE 7 — Event Delegation
  const c7 = makeSection("Case 7 — Event Delegation");
  const list = document.createElement("ul");
  list.style.cssText = "list-style:none; padding-left:0;";
  ["JavaScript","HTML","CSS","DOM"].forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    li.style.cssText = `
      background:#f0f0f0;
      border:1px solid #ccc;
      padding:8px;
      border-radius:8px;
      margin-bottom:6px;
      cursor:pointer;
    `;
    list.appendChild(li);
  });
  c7.appendChild(list);
  const listMsg = document.createElement("p");
  c7.appendChild(listMsg);
  list.addEventListener("click", e => {
    if (e.target.tagName === "LI") {
      listMsg.textContent = `You clicked → ${e.target.textContent}`;
    }
  });

 // BONUS — BOM EVENTS
const bom = makeSection("BOM Events");

const bomMsg = document.createElement("p");
bomMsg.style.color = "black";  // qoraalka cad ee muuqda
bom.appendChild(bomMsg);

window.addEventListener("load", () => bomMsg.textContent = "Page Loaded ");
window.addEventListener("scroll", () => bomMsg.textContent = "Scrolling…");
window.addEventListener("resize", () => {
  bomMsg.textContent = `Window resized → ${innerWidth} x ${innerHeight}`;
});
window.addEventListener("online", () => bomMsg.textContent = "You are Online ");
window.addEventListener("offline", () => bomMsg.textContent = "You are Offline ");
}

// ===== FOOTER (STICKY BOTTOM) =====
const footer = document.createElement("footer");
footer.style.cssText = `
  position:fixed;
  bottom:0;
  left:0;
  width:100%;
  background:#0d47a1;
  color:white;
  padding:15px;
  text-align:center;
  font-size:16px;
  z-index:50;
`;

// FOOTER TEXT
const p = document.createElement("p");
p.textContent = "Prepared by Class A";
p.style.margin = "0";

footer.appendChild(p);
document.body.appendChild(footer);


// SI AAN FOOTER U QARIN CONTENT-KA
document.body.style.paddingBottom = "70px";


// SHOW HOME PAGE BY DEFAULT
showHome();
title.textContent = " My Project (DOM JavaScript)";
sub.textContent = "Mashruucan waxaa lagu dhisay JavaScript DOM oo kaliya";
