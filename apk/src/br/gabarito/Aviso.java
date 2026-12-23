package br.gabarito;
import android.app.*;import android.content.*;import android.media.*;import android.net.Uri;import android.os.Build;
public class Aviso extends BroadcastReceiver{
 static final long[] V={0,400,200,400,200,400};
 public void onReceive(Context c,Intent in){int id=in.getIntExtra("id",0);boolean b=id==9;
  String t,x;if(b){android.content.SharedPreferences s=Util.p(c);t=s.getString("tit","Bloco conclu\u00eddo");x=s.getString("txt","");s.edit().remove("fim").apply();}
  else{t=Util.NOME[id];x=Util.TXT[id];}
  NotificationManager n=(NotificationManager)c.getSystemService(Context.NOTIFICATION_SERVICE);String ch=b?"bloco":"lembrete";Uri som=RingtoneManager.getDefaultUri(b?RingtoneManager.TYPE_ALARM:RingtoneManager.TYPE_NOTIFICATION);
  Notification.Builder k=new Notification.Builder(c).setSmallIcon(R.drawable.sino).setColor(0xFF2340C4).setContentTitle(t).setContentText(x).setAutoCancel(true).setContentIntent(PendingIntent.getActivity(c,20,Util.abrir(c),PendingIntent.FLAG_UPDATE_CURRENT|Util.IMUT));
  // canais de notificação (Android 8+), por reflexão: a biblioteca usada na compilação é anterior
  if(Build.VERSION.SDK_INT>=26)try{Class<?> C=Class.forName("android.app.NotificationChannel");Object o=C.getConstructor(String.class,CharSequence.class,int.class).newInstance(ch,b?"Fim do bloco":"Lembretes de estudo",4);
   AudioAttributes aa=new AudioAttributes.Builder().setUsage(b?AudioAttributes.USAGE_ALARM:AudioAttributes.USAGE_NOTIFICATION).build();
   C.getMethod("setSound",Uri.class,AudioAttributes.class).invoke(o,som,aa);C.getMethod("setVibrationPattern",long[].class).invoke(o,(Object)V);C.getMethod("enableVibration",boolean.class).invoke(o,true);
   NotificationManager.class.getMethod("createNotificationChannel",C).invoke(n,o);Notification.Builder.class.getMethod("setChannelId",String.class).invoke(k,ch);}catch(Exception e){android.util.Log.e("Gabarito","canal",e);}
  else k.setPriority(Notification.PRIORITY_HIGH).setSound(som).setVibrate(V);
  n.notify(b?9:1,k.build());if(!b)Util.agenda(c);}
}
