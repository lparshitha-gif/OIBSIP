const USERS_KEY='northstar-demo-users',SESSION_KEY='northstar-demo-session';
const readUsers=()=>JSON.parse(localStorage.getItem(USERS_KEY)||'{}');
async function hashPassword(password){const bytes=new TextEncoder().encode(password);const digest=await crypto.subtle.digest('SHA-256',bytes);return Array.from(new Uint8Array(digest)).map(b=>b.toString(16).padStart(2,'0')).join('');}
function message(text,isError=true){const el=document.querySelector('#message');if(el){el.textContent=text;el.className='message'+(isError?' error':'');}}
const register=document.querySelector('#register-form');
if(register){register.addEventListener('submit',async e=>{e.preventDefault();const email=document.querySelector('#email').value.trim().toLowerCase(),password=document.querySelector('#password').value;
 if(!email||!password){message('Please complete every field.');return;}
 if(password.length<8||!/[0-9]/.test(password)){message('Password must be at least 8 characters and contain a number.');return;}
 if(!crypto.subtle){message('Secure hashing is unavailable. Open this demo through localhost or a secure browser context.');return;}
 const users=readUsers();if(users[email]){message('An account with this email already exists.');return;}
 users[email]={passwordHash:await hashPassword(password),createdAt:new Date().toISOString()};localStorage.setItem(USERS_KEY,JSON.stringify(users));message('Account created! Redirecting to sign in…',false);setTimeout(()=>location.href='login.html',900);
 });}
const login=document.querySelector('#login-form');
if(login){login.addEventListener('submit',async e=>{e.preventDefault();const email=document.querySelector('#email').value.trim().toLowerCase(),password=document.querySelector('#password').value;
 if(!email||!password){message('Please enter your email and password.');return;}
 if(!crypto.subtle){message('Secure hashing is unavailable. Open this demo through localhost or a secure browser context.');return;}
 const users=readUsers(),user=users[email],hash=await hashPassword(password);
 if(!user||user.passwordHash!==hash){message('Email or password is incorrect.');return;}
 sessionStorage.setItem(SESSION_KEY,email);location.href='dashboard.html';
 });}
if(location.pathname.endsWith('dashboard.html')){const email=sessionStorage.getItem(SESSION_KEY);if(!email){location.replace('login.html');}else{document.querySelector('#welcome').textContent='Welcome, '+email.split('@')[0]+'.';document.querySelector('#logout').addEventListener('click',()=>{sessionStorage.removeItem(SESSION_KEY);location.replace('login.html');});}}
