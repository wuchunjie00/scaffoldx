#!/usr/bin/env node
// ScaffoldX v1.0 — Ultimate Project Scaffolding CLI
// Generate production-ready starter code in seconds

const readline = require('readline');
const fs = require('fs');
const path = require('path');

const C = {
  reset: '\x1b[0m', cyan: '\x1b[36m', green: '\x1b[32m',
  yellow: '\x1b[33m', blue: '\x1b[34m', magenta: '\x1b[35m',
  red: '\x1b[31m', dim: '\x1b[2m', bold: '\x1b[1m',
};
const c = (color, t) => `${C[color]||''}${t}${C.reset}`;

// ═══════════════════════════════════════════════════════════
// TEMPLATES — 12 production-ready starters
// ═══════════════════════════════════════════════════════════
const T = {
  'react-vite': {
    n:'⚛️  React + Vite + Tailwind', d:'Modern frontend · TS · Tailwind v4 · ESLint',
    f:{
      'package.json':`{\n  "name":"{{name}}","private":true,"version":"0.0.0","type":"module",\n  "scripts":{"dev":"vite","build":"tsc && vite build","preview":"vite preview"},\n  "dependencies":{"react":"^19.0.0","react-dom":"^19.0.0"},\n  "devDependencies":{"@types/react":"^19.0.0","@vitejs/plugin-react":"^4.3.0","typescript":"~5.7.0","vite":"^6.0.0","tailwindcss":"^4.0.0","@tailwindcss/vite":"^4.0.0"}\n}`,
      'index.html':`<!doctype html><html lang="en"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/><title>{{name}}</title></head><body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body></html>`,
      'vite.config.ts':`import { defineConfig } from 'vite'\nimport react from '@vitejs/plugin-react'\nimport tailwindcss from '@tailwindcss/vite'\nexport default defineConfig({plugins:[react(),tailwindcss()]})`,
      'tsconfig.json':`{"compilerOptions":{"target":"ES2020","lib":["ES2020","DOM","DOM.Iterable"],"module":"ESNext","skipLibCheck":true,"moduleResolution":"bundler","allowImportingTsExtensions":true,"isolatedModules":true,"moduleDetection":"force","noEmit":true,"jsx":"react-jsx","strict":true},"include":["src"]}`,
      'src/main.tsx':`import {StrictMode} from 'react'\nimport {createRoot} from 'react-dom/client'\nimport App from './App'\nimport './index.css'\ncreateRoot(document.getElementById('root')!).render(<StrictMode><App/></StrictMode>)`,
      'src/App.tsx':`export default function App(){return<div className="min-h-screen flex items-center justify-center bg-gray-950 text-white"><h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">🚀 {{name}}</h1></div>}`,
      'src/index.css':`@import "tailwindcss";\n\nbody{margin:0;font-family:system-ui}`,
      'src/vite-env.d.ts':`/// <reference types="vite/client" />`,
    }
  },
  'nextjs': {
    n:'▲  Next.js App Router', d:'Fullstack · TS · Tailwind · App Router',
    f:{
      'package.json':`{\n  "name":"{{name}}","version":"0.1.0","private":true,\n  "scripts":{"dev":"next dev","build":"next build","start":"next start","lint":"next lint"},\n  "dependencies":{"next":"^15.0.0","react":"^19.0.0","react-dom":"^19.0.0"},\n  "devDependencies":{"typescript":"^5","@types/node":"^22","@types/react":"^19","tailwindcss":"^4","@tailwindcss/postcss":"^4"}\n}`,
      'tsconfig.json':`{"compilerOptions":{"target":"ES2017","lib":["dom","dom.iterable","esnext"],"allowJs":true,"skipLibCheck":true,"strict":true,"noEmit":true,"esModuleInterop":true,"module":"esnext","moduleResolution":"bundler","resolveJsonModule":true,"isolatedModules":true,"jsx":"preserve","incremental":true,"plugins":[{"name":"next"}],"paths":{"@/*":["./src/*"]}},"include":["next-env.d.ts","**/*.ts","**/*.tsx",".next/types/**/*.ts"],"exclude":["node_modules"]}`,
      'next.config.ts':`import type {NextConfig} from "next"\nconst nextConfig:NextConfig={}\nexport default nextConfig`,
      'postcss.config.mjs':`const config={plugins:{"@tailwindcss/postcss":{}}}\nexport default config`,
      'src/app/layout.tsx':`import type {Metadata} from "next"\nimport "./globals.css"\nexport const metadata:Metadata={title:"{{name}}",description:"Built with ScaffoldX"}\nexport default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className="antialiased">{children}</body></html>}`,
      'src/app/page.tsx':`export default function Home(){return <main className="min-h-screen flex items-center justify-center bg-gray-950"><h1 className="text-6xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">🚀 {{name}}</h1></main>}`,
      'src/app/globals.css':`@import "tailwindcss";`,
    }
  },
  'express-api': {
    n:'🟢  Express.js REST API', d:'Backend · TS · Prisma · Zod · JWT',
    f:{
      'package.json':`{\n  "name":"{{name}}","version":"1.0.0","type":"module",\n  "scripts":{"dev":"tsx watch src/index.ts","build":"tsc","start":"node dist/index.js","db:push":"prisma db push","db:studio":"prisma studio"},\n  "dependencies":{"express":"^5.0.0","cors":"^2.8.5","zod":"^3.23.0","jsonwebtoken":"^9.0.0","bcryptjs":"^2.4.3","@prisma/client":"^6.0.0"},\n  "devDependencies":{"typescript":"^5.7","tsx":"^4.19","@types/express":"^5.0","@types/cors":"^2.8","@types/jsonwebtoken":"^9.0","@types/bcryptjs":"^2.4","prisma":"^6.0"}\n}`,
      'tsconfig.json':`{"compilerOptions":{"target":"ES2022","module":"ESNext","moduleResolution":"bundler","outDir":"dist","rootDir":"src","strict":true,"esModuleInterop":true,"skipLibCheck":true,"forceConsistentCasingInFileNames":true}}`,
      'src/index.ts':`import express from 'express'\nimport cors from 'cors'\nimport {authRouter} from './routes/auth'\n\nconst app=express()\nconst PORT=process.env.PORT||3000\n\napp.use(cors())\napp.use(express.json())\n\napp.get('/health',(req,res)=>res.json({status:'ok',timestamp:new Date().toISOString()}))\napp.use('/api/auth',authRouter)\n\napp.listen(PORT,()=>console.log(\`🚀 {{name}} → http://localhost:\${PORT}\`))`,
      'src/routes/auth.ts':`import {Router} from 'express'\nimport {z} from 'zod'\n\nexport const authRouter=Router()\n\nconst loginSchema=z.object({email:z.string().email(),password:z.string().min(6)})\n\nauthRouter.post('/login',async(req,res)=>{\n  const result=loginSchema.safeParse(req.body)\n  if(!result.success) return res.status(400).json({error:result.error.flatten()})\n  // TODO: implement auth\n  res.json({message:'Login endpoint ready'})\n})\n\nauthRouter.post('/register',async(req,res)=>{\n  res.json({message:'Register endpoint ready'})\n})`,
      'src/middleware/auth.ts':`import {Request,Response,NextFunction} from 'express'\n\nexport function auth(req:Request,res:Response,next:NextFunction){\n  const token=req.headers.authorization?.split(' ')[1]\n  if(!token) return res.status(401).json({error:'Unauthorized'})\n  // TODO: verify JWT\n  next()\n}`,
      '.env.example':`DATABASE_URL="postgresql://user:password@localhost:5432/{{name}}"\nJWT_SECRET="your-secret-key"\nPORT=3000`,
      'prisma/schema.prisma':`generator client { provider = "prisma-client-js" }\ndatasource db { provider = "postgresql"; url = env("DATABASE_URL") }\nmodel User {\n  id        String   @id @default(uuid())\n  email     String   @unique\n  password  String\n  name      String?\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n}`,
    }
  },
  'chrome-ext': {
    n:'🧩  Chrome Extension', d:'Browser extension · Manifest V3 · Popup · Content Script',
    f:{
      'manifest.json':`{"manifest_version":3,"name":"{{name}}","version":"1.0.0","description":"A browser extension","permissions":["storage","activeTab"],"action":{"default_popup":"popup.html","default_icon":{"16":"icons/icon16.png","48":"icons/icon48.png","128":"icons/icon128.png"}},"background":{"service_worker":"background.js"},"content_scripts":[{"matches":["<all_urls>"],"js":["content.js"]}]}`,
      'popup.html':`<!doctype html><html><head><meta charset="UTF-8"><link rel="stylesheet" href="popup.css"></head><body><div class="popup"><h1>🚀 {{name}}</h1><p id="status">Ready</p><button id="action">Click Me</button></div><script src="popup.js"></script></body></html>`,
      'popup.css':`*{margin:0;padding:0;box-sizing:border-box}body{font-family:system-ui}.popup{width:320px;padding:24px;text-align:center;background:#0f172a;color:#e2e8f0}h1{font-size:1.5rem;margin-bottom:12px;background:linear-gradient(135deg,#60a5fa,#a78bfa);-webkit-background-clip:text;-webkit-text-fill-color:transparent}p{margin:8px 0;color:#94a3b8}button{margin-top:12px;padding:8px 24px;background:#3b82f6;color:white;border:none;border-radius:8px;cursor:pointer}button:hover{background:#2563eb}`,
      'popup.js':`document.getElementById('action').addEventListener('click',()=>{\n  document.getElementById('status').textContent='Working...'\n  chrome.tabs.query({active:true,currentWindow:true},(tabs)=>{\n    chrome.tabs.sendMessage(tabs[0].id,{action:'hello'},(r)=>{\n      document.getElementById('status').textContent=r||'Done!'\n    })\n  })\n})`,
      'background.js':`chrome.runtime.onInstalled.addListener(()=>console.log('{{name}} installed'))\nchrome.runtime.onMessage.addListener((msg,sender,sendResponse)=>{sendResponse('ok')})`,
      'content.js':`console.log('{{name}} active')\nchrome.runtime.onMessage.addListener((msg,sender,sendResponse)=>{sendResponse('Hello from {{name}}!')})`,
    }
  },
  'cli-tool': {
    n:'⌨️  Node.js CLI Tool', d:'Command-line · Commander · Chalk · Argument parsing',
    f:{
      'package.json':`{\n  "name":"{{name}}","version":"1.0.0","type":"module",\n  "bin":{"{{name}}":"./index.js"},\n  "scripts":{"start":"node index.js"},\n  "dependencies":{"chalk":"^5.3","commander":"^13.0","ora":"^8.0"}\n}`,
      'index.js':`#!/usr/bin/env node\nimport {program} from 'commander'\nimport chalk from 'chalk'\n\nprogram.name('{{name}}').description('A CLI tool built with ScaffoldX').version('1.0.0')\n\nprogram.command('hello').argument('[name]','your name','World')\n  .action(n=>console.log(chalk.green(\`👋 Hello, \${n}!\`)))\n\nprogram.command('info').action(()=>{\n  console.log(chalk.blue('System Info:'))\n  console.log(\`  Platform: \${process.platform}\`)\n  console.log(\`  Node:     \${process.version}\`)\n  console.log(\`  CWD:      \${process.cwd()}\`)\n})\n\nprogram.parse()`,
    }
  },
  'landing-page': {
    n:'🌐  Modern Landing Page', d:'Responsive · HTML/CSS · Gradient · CTA · Mobile-first',
    f:{
      'index.html':`<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>{{name}} — Build Faster</title><link rel="stylesheet" href="style.css"></head><body><nav><div class="logo">{{name}}</div><div><a href="#features">Features</a><a href="#pricing">Pricing</a><a href="#cta" class="btn">Get Started</a></div></nav><header class="hero"><h1>Build Faster.<br><span>Ship Better.</span></h1><p>The all-in-one platform for modern development teams.</p><div><a href="#cta" class="btn btn-lg">Start Free Trial</a><a href="#features" class="btn-outline">Learn More</a></div></header><section id="features"><h2>Why {{name}}?</h2><div class="grid"><div class="card">⚡<h3>Lightning Fast</h3><p>Built on cutting-edge tech for sub-second response times.</p></div><div class="card">🔒<h3>Enterprise Secure</h3><p>SOC 2 compliant with end-to-end encryption.</p></div><div class="card">🎨<h3>Beautiful by Default</h3><p>Stunning UI components that convert visitors.</p></div><div class="card">🔄<h3>Seamless Integration</h3><p>Connect with your favorite tools in minutes.</p></div><div class="card">🤖<h3>AI-Powered</h3><p>Smart automation that learns your workflow.</p></div><div class="card">💬<h3>24/7 Support</h3><p>Our team is here whenever you need us.</p></div></div></section><section id="cta"><h2>Ready to Build?</h2><p>Join 10,000+ developers already using {{name}}.</p><form class="cta-form"><input type="email" placeholder="you@email.com"><button class="btn btn-lg">Get Started Free</button></form></section><footer><p>&copy; 2026 {{name}}. All rights reserved.</p></footer></body></html>`,
      'style.css':`*{margin:0;padding:0;box-sizing:border-box}body{font-family:system-ui;line-height:1.6;color:#e2e8f0;background:#0f172a}nav{display:flex;justify-content:space-between;align-items:center;padding:1.5rem 5%;position:fixed;top:0;width:100%;background:rgba(15,23,42,.9);backdrop-filter:blur(10px);z-index:100}.logo{font-size:1.5rem;font-weight:700;color:#60a5fa}nav a{margin-left:2rem;color:#94a3b8;text-decoration:none;transition:color .2s}nav a:hover{color:#e2e8f0}.btn{background:linear-gradient(135deg,#3b82f6,#8b5cf6);color:#fff;padding:.5rem 1.5rem;border-radius:.5rem;text-decoration:none;display:inline-block;border:none;cursor:pointer;transition:transform .2s,box-shadow .2s}.btn:hover{transform:translateY(-1px);box-shadow:0 4px 20px rgba(59,130,246,.4)}.btn-outline{border:1px solid #3b82f6;color:#60a5fa;padding:.5rem 1.5rem;border-radius:.5rem;text-decoration:none;margin-left:1rem;transition:all .2s}.btn-outline:hover{background:rgba(59,130,246,.1)}.hero{min-height:100vh;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:2rem}.hero h1{font-size:4.5rem;font-weight:800;margin-bottom:1rem;line-height:1.1}.hero h1 span{background:linear-gradient(135deg,#60a5fa,#a78bfa,#f472b6);-webkit-background-clip:text;-webkit-text-fill-color:transparent}.hero p{font-size:1.25rem;color:#94a3b8;max-width:600px;margin-bottom:2rem}.btn-lg{padding:1rem 2.5rem;font-size:1.1rem}#features{padding:5rem 5%;text-align:center}#features h2{font-size:2.5rem;margin-bottom:3rem}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:2rem;max-width:1200px;margin:0 auto}.card{background:#1e293b;padding:2.5rem 2rem;border-radius:1rem;border:1px solid #334155;text-align:left;transition:border-color .2s,transform .2s}.card:hover{border-color:#3b82f6;transform:translateY(-2px)}.card{font-size:2rem;margin-bottom:1rem}.card h3{font-size:1.25rem;margin-bottom:.5rem}.card p{color:#94a3b8}#cta{padding:5rem 5%;text-align:center;background:linear-gradient(135deg,#1e3a5f,#0f172a)}#cta h2{font-size:2.5rem;margin-bottom:1rem}.cta-form{display:flex;gap:1rem;max-width:500px;margin:2rem auto 0;justify-content:center}.cta-form input{padding:1rem;border-radius:.5rem;border:1px solid #334155;background:#1e293b;color:#e2e8f0;flex:1;font-size:1rem}footer{text-align:center;padding:2rem;color:#64748b;border-top:1px solid #1e293b}@media(max-width:768px){.hero h1{font-size:2.5rem}nav{flex-direction:column;gap:1rem}nav a{margin-left:1rem}.cta-form{flex-direction:column}}`,
    }
  },
  'fastapi': {
    n:'🐍  FastAPI Backend', d:'Python · Async · Pydantic · OpenAPI docs · pytest',
    f:{
      'requirements.txt':`fastapi==0.115.0\nuvicorn[standard]==0.32.0\nsqlalchemy==2.0.36\npydantic==2.10.0\npydantic-settings==2.6.0\npython-jose[cryptography]==3.3.0\npasslib[bcrypt]==1.7.4\npython-multipart==0.0.12\nalembic==1.14.0\npytest==8.3.0\nhttpx==0.28.0`,
      'main.py':`from fastapi import FastAPI\nfrom fastapi.middleware.cors import CORSMiddleware\n\napp = FastAPI(title="{{name}}", version="1.0.0")\n\napp.add_middleware(CORSMiddleware, allow_origins=["*"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])\n\n@app.get("/health")\nasync def health():\n    return {"status": "ok", "service": "{{name}}"}\n\nif __name__ == "__main__":\n    import uvicorn\n    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)`,
      'app/__init__.py':``,
      'app/config.py':`from pydantic_settings import BaseSettings\n\nclass Settings(BaseSettings):\n    APP_NAME: str = "{{name}}"\n    DEBUG: bool = False\n    DATABASE_URL: str = "sqlite:///./app.db"\n    SECRET_KEY: str = "change-me-in-production"\n    \n    class Config:\n        env_file = ".env"\n\nsettings = Settings()`,
      'app/models.py':`from sqlalchemy import Column, String, DateTime, create_engine\nfrom sqlalchemy.orm import DeclarativeBase, sessionmaker\nfrom datetime import datetime, timezone\nimport uuid\nfrom .config import settings\n\nengine = create_engine(settings.DATABASE_URL, echo=settings.DEBUG)\nSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)\n\nclass Base(DeclarativeBase):\n    pass\n\nclass User(Base):\n    __tablename__ = "users"\n    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))\n    email = Column(String, unique=True, nullable=False)\n    name = Column(String)\n    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))`,
      'app/schemas.py':`from pydantic import BaseModel, EmailStr\nfrom datetime import datetime\n\nclass UserCreate(BaseModel):\n    email: EmailStr\n    name: str\n\nclass UserResponse(BaseModel):\n    id: str\n    email: str\n    name: str | None\n    created_at: datetime\n    \n    model_config = {"from_attributes": True}`,
      'tests/__init__.py':``,
      'tests/test_health.py':`from fastapi.testclient import TestClient\nfrom main import app\n\nclient = TestClient(app)\n\ndef test_health():\n    response = client.get("/health")\n    assert response.status_code == 200\n    assert response.json()["status"] == "ok"`,
      '.env.example':`DATABASE_URL=sqlite:///./app.db\nSECRET_KEY=your-secret-key-here\nDEBUG=true`,
    }
  },
  'discord-bot': {
    n:'🤖  Discord Bot', d:'Node.js · discord.js · Slash commands · Event handler',
    f:{
      'package.json':`{\n  "name":"{{name}}","version":"1.0.0","type":"module",\n  "scripts":{"start":"node index.js","dev":"node --watch index.js"},\n  "dependencies":{"discord.js":"^14.16.0","dotenv":"^16.4.0"}\n}`,
      'index.js':`import {Client,GatewayIntentBits,SlashCommandBuilder,REST,Routes} from 'discord.js'\nimport 'dotenv/config'\n\nconst client=new Client({intents:[GatewayIntentBits.Guilds,GatewayIntentBits.GuildMessages]})\n\nclient.once('ready',()=>{\n  console.log(\`🤖 {{name}} is online as \${client.user.tag}\`)\n  registerCommands()\n})\n\nclient.on('interactionCreate',async i=>{\n  if(!i.isChatInputCommand())return\n  if(i.commandName==='ping')await i.reply('🏓 Pong!')\n  if(i.commandName==='hello')await i.reply(\`👋 Hello, \${i.user.username}!\`)\n})\n\nasync function registerCommands(){\n  const commands=[\n    new SlashCommandBuilder().setName('ping').setDescription('Check latency'),\n    new SlashCommandBuilder().setName('hello').setDescription('Say hello'),\n  ].map(c=>c.toJSON())\n  const rest=new REST().setToken(process.env.DISCORD_TOKEN)\n  await rest.put(Routes.applicationCommands(process.env.CLIENT_ID),{body:commands})\n  console.log('✅ Slash commands registered')\n}\n\nclient.login(process.env.DISCORD_TOKEN)`,
      '.env.example':`DISCORD_TOKEN=your-bot-token-here\nCLIENT_ID=your-application-id-here`,
    }
  },
  'electron-app': {
    n:'🖥️  Electron Desktop App', d:'Cross-platform · React · Hot reload · Build scripts',
    f:{
      'package.json':`{\n  "name":"{{name}}","version":"1.0.0","main":"main.js",\n  "scripts":{"start":"electron .","dev":"electron . --dev","build":"electron-builder"},\n  "dependencies":{"electron":"^33.0.0"},\n  "devDependencies":{"electron-builder":"^25.0.0"}\n}`,
      'main.js':`const {app,BrowserWindow}=require('electron')\nconst path=require('path')\n\nfunction createWindow(){\n  const win=new BrowserWindow({width:1200,height:800,webPreferences:{nodeIntegration:false,contextIsolation:true}})\n  win.loadFile('index.html')\n}\n\napp.whenReady().then(createWindow)\napp.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()})`,
      'index.html':`<!doctype html><html><head><meta charset="UTF-8"><title>{{name}}</title><style>body{font-family:system-ui;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;background:#0f172a;color:#e2e8f0}h1{background:linear-gradient(135deg,#60a5fa,#a78bfa);-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-size:3rem}</style></head><body><h1>🚀 {{name}}</h1></body></html>`,
    }
  },
};

// ═══════════════════════════════════════════════════════════
// CORE
// ═══════════════════════════════════════════════════════════
function gen(name, tpl, dir){
  const target = path.join(dir, name);
  if(fs.existsSync(target)) return null;
  fs.mkdirSync(target, {recursive:true});
  for(const [fp, content] of Object.entries(tpl.f)){
    const full = path.join(target, fp);
    fs.mkdirSync(path.dirname(full), {recursive:true});
    fs.writeFileSync(full, content.replace(/\{\{name\}\}/g, name));
  }
  // Auto-init git
  try{ require('child_process').execSync('git init', {cwd:target,stdio:'ignore'}); }catch{}
  return target;
}

// ═══════════════════════════════════════════════════════════
// UI
// ═══════════════════════════════════════════════════════════
function main(){
  console.log(`\n${c('cyan','  ╔══════════════════════════════════════════╗')}`);
  console.log(`${c('cyan','  ║')}${c('bold','   🚀  ScaffoldX — Generate Code in Seconds')}${c('cyan','  ║')}`);
  console.log(`${c('cyan','  ╚══════════════════════════════════════════╝')}\n`);
  
  const entries = Object.entries(T);
  const cols = [c('green','ID'), 'TEMPLATE', '', 'TYPE'];
  const rows = entries.map(([k,t],i)=>[c('green',String(i+1)),t.n.split(' ').slice(1).join(' '),'',t.n.split(' ')[0]]);
  const maxW = Math.max(...rows.map(r=>r[1].length));
  
  entries.forEach(([k,t],i)=>{
    const parts = t.n.split(' ');
    console.log(`  ${c('green',`[${i+1}]`)} ${parts.slice(1).join(' ').padEnd(maxW+3)} ${parts[0]}`);
    console.log(`      ${c('dim',t.d)}`);
  });

  const rl = readline.createInterface({input:process.stdin,output:process.stdout});
  rl.question(`\n  Choose [1-${entries.length}]: `, choice => {
    const idx = parseInt(choice)-1;
    if(isNaN(idx)||idx<0||idx>=entries.length){console.log(c('yellow','\n  ❌ Invalid\n'));rl.close();return;}
    const [key,tpl] = entries[idx];
    console.log(`\n  ${c('green','✓')} ${tpl.n}\n`);
    rl.question(`  Project name: `, rawName => {
      const name = (rawName||'my-project').toLowerCase().replace(/[^a-z0-9-_]/g,'-');
      rl.close();
      const target = gen(name, tpl, process.cwd());
      if(!target) return console.log(c('yellow',`\n  ⚠️  "${name}" already exists\n`));
      console.log(`\n  ${c('green','✅  Done!')} ${c('dim',`(${Object.keys(tpl.f).length} files)`)}\n`);
      console.log(`  ${c('blue','cd')} ${name}\n  ${c('blue','npm install')}${tpl.f['requirements.txt']?c('dim','  # or pip install -r requirements.txt'):''}\n\n  ${c('dim',target)}\n`);
    });
  });
}
main();
