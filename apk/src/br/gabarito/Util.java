package br.gabarito;
import android.app.*;import android.content.*;import java.util.Calendar;
final class Util{
 static final int IMUT=1<<26, N=3;
 static final String[] NOME={"Hora de estudar","Estudo de sábado","Revisões da semana"};
 static final String[] TXT={"Abra o sistema e comece pela primeira revisão.","Questões misturadas, caderno de erros e redação.","Veja o que venceu e como ficou sua meta."};
 static final int[] H={14,9,19}, M={30,0,0}, D={0x3E,0x40,0x01};
 static SharedPreferences p(Context c){return c.getSharedPreferences("g",0);}
 static boolean on(Context c,int i){return p(c).getBoolean("on"+i,true);}
 static int hora(Context c,int i){return p(c).getInt("h"+i,H[i]*60+M[i]);}
 static int dias(Context c,int i){return p(c).getInt("d"+i,D[i]);}
 static PendingIntent pi(Context c,int id){return PendingIntent.getBroadcast(c,id,new Intent(c,Aviso.class).putExtra("id",id),PendingIntent.FLAG_UPDATE_CURRENT|IMUT);}
 static long proximo(int min,int dias,long agora){
  for(int k=0;k<8;k++){Calendar x=Calendar.getInstance();x.setTimeInMillis(agora);x.add(Calendar.DATE,k);x.set(Calendar.HOUR_OF_DAY,min/60);x.set(Calendar.MINUTE,min%60);x.set(Calendar.SECOND,0);x.set(Calendar.MILLISECOND,0);
   if((dias&(1<<(x.get(Calendar.DAY_OF_WEEK)-1)))!=0&&x.getTimeInMillis()>agora)return x.getTimeInMillis();}
  return 0;}
 static void agenda(Context c){AlarmManager a=(AlarmManager)c.getSystemService(Context.ALARM_SERVICE);
  for(int i=0;i<N;i++){PendingIntent q=pi(c,i);a.cancel(q);long t=on(c,i)?proximo(hora(c,i),dias(c,i),System.currentTimeMillis()):0;
   if(t>0)try{a.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,t,q);}catch(SecurityException e){a.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,t,q);}}
  long f=p(c).getLong("fim",0);if(f>System.currentTimeMillis())bloco(c,f);}
 static void bloco(Context c,long f){AlarmManager a=(AlarmManager)c.getSystemService(Context.ALARM_SERVICE);PendingIntent q=pi(c,9);
  if(f==0){a.cancel(q);return;}
  PendingIntent v=PendingIntent.getActivity(c,8,new Intent(c,Main.class),PendingIntent.FLAG_UPDATE_CURRENT|IMUT);
  try{a.setAlarmClock(new AlarmManager.AlarmClockInfo(f,v),q);}catch(SecurityException e){a.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,f,q);}}
 static Intent abrir(Context c){return new Intent(c,Main.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK|Intent.FLAG_ACTIVITY_SINGLE_TOP);}
}
