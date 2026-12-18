const {app,BrowserWindow,Menu}=require('electron');const path=require('path'),fs=require('fs');
if(!app.requestSingleInstanceLock())app.quit();
let win,done=false;
function backup(d){const dir=path.join(app.getPath('documents'),'BST-Backups');fs.mkdirSync(dir,{recursive:true});
 fs.writeFileSync(path.join(dir,'bst-'+new Date().toISOString().slice(0,10)+'.json'),d);
 fs.readdirSync(dir).filter(f=>f.endsWith('.json')).sort().slice(0,-30).forEach(f=>fs.unlinkSync(path.join(dir,f)))}
app.whenReady().then(()=>{Menu.setApplicationMenu(null);
 win=new BrowserWindow({width:1366,height:820,minWidth:900,minHeight:600,title:'BST Accounting – شركة الخطوات البابلية',icon:path.join(__dirname,'build','icon.ico'),backgroundColor:'#191c37',webPreferences:{contextIsolation:true,sandbox:true,spellcheck:false}});
 win.loadFile('index.html');
 win.webContents.setWindowOpenHandler(()=>({action:'deny'}));
 win.on('close',async e=>{if(done)return;e.preventDefault();
  try{const d=await win.webContents.executeJavaScript("localStorage.getItem('bst')");if(d)backup(d)}catch(x){}
  done=true;win.close()})});
app.on('second-instance',()=>{if(win){if(win.isMinimized())win.restore();win.focus()}});
app.on('window-all-closed',()=>app.quit());
