package br.gabarito;
import android.app.*;import android.content.*;import android.net.Uri;import android.os.*;import android.view.*;import android.webkit.*;import android.widget.*;import java.io.*;
/** Mostra o sistema que vem dentro do próprio APK. A internet só é usada para sincronizar. */
public class Main extends Activity{
 static final String BASE="https://app.concurso3000.local/";WebView w;ValueCallback<Uri[]> arq;String copia;
 protected void onCreate(Bundle b){super.onCreate(b);w=new WebView(this);w.setBackgroundColor(0xFF07120E);setContentView(w);
  WebSettings s=w.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setAllowFileAccess(false);s.setAllowContentAccess(false);s.setMediaPlaybackRequiresUserGesture(false);s.setTextZoom(100);
  w.addJavascriptInterface(new Ponte(),"Android");
  w.setWebViewClient(new WebViewClient(){
   public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r){Uri u=r.getUrl();if(!"app.concurso3000.local".equals(u.getHost()))return null;String p=u.getPath();if(p==null||p.length()<2)p="/index.html";
    String m=p.endsWith(".html")?"text/html":p.endsWith(".js")?"application/javascript":p.endsWith(".woff2")?"font/woff2":p.endsWith(".png")?"image/png":"application/json";
    try{return new WebResourceResponse(m,m.startsWith("text")||m.endsWith("script")||m.endsWith("json")?"utf-8":null,getAssets().open("web"+p));}catch(IOException e){return new WebResourceResponse("text/plain","utf-8",404,"Nao encontrado",null,new ByteArrayInputStream(new byte[0]));}}
   @SuppressWarnings("deprecation") public boolean shouldOverrideUrlLoading(WebView v,String u){if(u.startsWith(BASE))return false;if(u.startsWith("https://")||u.startsWith("http://"))try{startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse(u)));}catch(Exception e){Toast.makeText(Main.this,"Nenhum navegador encontrado",1).show();}return true;}});
  w.setWebChromeClient(new WebChromeClient(){public boolean onShowFileChooser(WebView v,ValueCallback<Uri[]> f,FileChooserParams p){if(arq!=null)arq.onReceiveValue(null);arq=f;try{startActivityForResult(new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"),1);}catch(Exception e){arq=null;return false;}return true;}});
  if(b==null||w.restoreState(b)==null)w.loadUrl(BASE);
  if(Build.VERSION.SDK_INT>=33&&checkSelfPermission("android.permission.POST_NOTIFICATIONS")!=0)requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"},1);
  Util.agenda(this);}
 class Ponte{
  @JavascriptInterface public void alarme(double fim,String tit,String txt){long f=(long)fim;if(f<=System.currentTimeMillis())return;Util.p(Main.this).edit().putLong("fim",f).putString("tit",tit).putString("txt",txt).apply();Util.bloco(Main.this,f);}
  @JavascriptInterface public void cancelaAlarme(){Util.p(Main.this).edit().remove("fim").apply();Util.bloco(Main.this,0);}
  @JavascriptInterface public void lembretes(){startActivity(new Intent(Main.this,Lembretes.class));}
  @JavascriptInterface public void salvar(final String nome,final String dados){runOnUiThread(new Runnable(){public void run(){copia=dados;try{startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("application/json").putExtra(Intent.EXTRA_TITLE,nome),2);}catch(Exception e){copia=null;Toast.makeText(Main.this,"N\u00e3o consegui abrir o seletor de arquivos",1).show();}}});}
 }
 protected void onActivityResult(int q,int r,Intent d){super.onActivityResult(q,r,d);Uri u=r==RESULT_OK&&d!=null?d.getData():null;
  if(q==1&&arq!=null){arq.onReceiveValue(u==null?null:new Uri[]{u});arq=null;}
  if(q==2){if(u!=null&&copia!=null)try{OutputStream o=getContentResolver().openOutputStream(u);o.write(copia.getBytes("UTF-8"));o.close();Toast.makeText(this,"C\u00f3pia salva",0).show();}catch(IOException e){Toast.makeText(this,"N\u00e3o consegui salvar a c\u00f3pia",1).show();}copia=null;}}
 /** Voltar fecha a janela aberta, depois volta de tela e por fim sai, mantendo o app vivo. */
 @SuppressWarnings("deprecation") public void onBackPressed(){w.evaluateJavascript("(function(){var d=document.querySelector('dialog[open]');if(d){d.close();return 1}return 0})()",new ValueCallback<String>(){public void onReceiveValue(String v){if("1".equals(v))return;if(w.canGoBack())w.goBack();else moveTaskToBack(true);}});}
 protected void onSaveInstanceState(Bundle b){super.onSaveInstanceState(b);w.saveState(b);}
 protected void onDestroy(){w.destroy();super.onDestroy();}
}
