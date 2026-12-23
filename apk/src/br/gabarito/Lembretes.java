package br.gabarito;
import android.app.*;import android.content.Intent;import android.graphics.*;import android.graphics.drawable.GradientDrawable;import android.os.*;import android.view.*;import android.widget.*;
public class Lembretes extends Activity{
 static final int TINTA=0xFF0B1A13,CANETA=0xFF0A6B3D,ROSA=0xFFD5E1DA,CLARO=0xFFDCF5E5,FUNDO=0xFFF2F7F4;
 float den;
 int px(int v){return Math.round(v*den);}
 GradientDrawable forma(int cor,int raio,int borda){GradientDrawable g=new GradientDrawable();g.setColor(cor);g.setCornerRadius(px(raio));if(borda!=0)g.setStroke(px(1),borda);return g;}
 TextView texto(String s,int sp,int cor,boolean n){TextView t=new TextView(this);t.setText(s);t.setTextSize(sp);t.setTextColor(cor);if(n)t.setTypeface(Typeface.DEFAULT_BOLD);return t;}
 Button botao(String s,int fundo,int cor){Button b=new Button(this);b.setText(s);b.setAllCaps(false);b.setTextSize(16);b.setTextColor(cor);b.setTypeface(Typeface.DEFAULT_BOLD);b.setBackground(forma(fundo,26,0));b.setStateListAnimator(null);b.setMinHeight(px(52));return b;}
 LinearLayout caixa(int dir){LinearLayout l=new LinearLayout(this);l.setOrientation(dir);l.setGravity(Gravity.CENTER_VERTICAL);return l;}
 LinearLayout.LayoutParams lp(int w,float peso,int topo,int dir){LinearLayout.LayoutParams p=new LinearLayout.LayoutParams(w,-2,peso);p.topMargin=px(topo);p.rightMargin=px(dir);return p;}
 protected void onCreate(Bundle b){super.onCreate(b);den=getResources().getDisplayMetrics().density;
  LinearLayout raiz=caixa(1);raiz.setBackgroundColor(FUNDO);
  TextView tit=texto("Lembretes",22,-1,true);tit.setBackgroundColor(0xFF07120E);tit.setPadding(px(20),px(20),px(20),px(20));raiz.addView(tit,lp(-1,0,0,0));
  LinearLayout c=caixa(1);c.setPadding(px(20),px(4),px(20),px(32));raiz.addView(c,lp(-1,0,0,0));
  c.addView(texto("O celular avisa mesmo com o aplicativo fechado.",15,0xFF51635A,false),lp(-1,0,14,0));
  for(int i=0;i<Util.N;i++)c.addView(lembrete(i),lp(-1,0,12,0));
  ScrollView s=new ScrollView(this);s.setFillViewport(true);s.setBackgroundColor(FUNDO);s.addView(raiz);setContentView(s);
  Util.agenda(this);}
 static String hhmm(int m){return String.format(java.util.Locale.ROOT,"%02d:%02d",m/60,m%60);}
 View lembrete(final int i){LinearLayout l=caixa(1);l.setBackground(forma(-1,14,ROSA));l.setPadding(px(16),px(12),px(16),px(14));LinearLayout a=caixa(0);a.addView(texto(Util.NOME[i],16,TINTA,true),lp(0,1,0,8));
  final Button hr=botao(hhmm(Util.hora(this,i)),CLARO,TINTA);hr.setContentDescription("Horário de "+Util.NOME[i]);hr.setOnClickListener(new View.OnClickListener(){public void onClick(View v){int m=Util.hora(Lembretes.this,i);new TimePickerDialog(Lembretes.this,new TimePickerDialog.OnTimeSetListener(){public void onTimeSet(TimePicker t,int hh,int mm){Util.p(Lembretes.this).edit().putInt("h"+i,hh*60+mm).apply();hr.setText(hhmm(hh*60+mm));Util.agenda(Lembretes.this);}},m/60,m%60,true).show();}});a.addView(hr,lp(-2,0,0,8));
  Switch s=new Switch(this);s.setChecked(Util.on(this,i));s.setMinHeight(px(48));s.setContentDescription("Ativar "+Util.NOME[i]);s.setOnCheckedChangeListener(new CompoundButton.OnCheckedChangeListener(){public void onCheckedChanged(CompoundButton b,boolean v){Util.p(Lembretes.this).edit().putBoolean("on"+i,v).apply();Util.agenda(Lembretes.this);}});a.addView(s);l.addView(a,lp(-1,0,0,0));
  LinearLayout d=caixa(0);String[] N={"D","S","T","Q","Q","S","S"},C={"Domingo","Segunda","Terça","Quarta","Quinta","Sexta","Sábado"};for(int k=0;k<7;k++){final int bit=1<<k;final Button b=botao(N[k],0,0);b.setMinWidth(0);b.setMinimumWidth(0);b.setMinHeight(px(44));b.setMinimumHeight(0);b.setPadding(0,0,0,0);final String nome=C[k];pinta(b,(Util.dias(this,i)&bit)!=0,nome);b.setOnClickListener(new View.OnClickListener(){public void onClick(View v){int x=Util.dias(Lembretes.this,i)^bit;Util.p(Lembretes.this).edit().putInt("d"+i,x).apply();pinta(b,(x&bit)!=0,nome);Util.agenda(Lembretes.this);}});d.addView(b,lp(0,1,0,k<6?4:0));}l.addView(d,lp(-1,0,8,0));return l;}
 void pinta(Button b,boolean on,String n){b.setBackground(forma(on?CANETA:0xFFFFFFFF,22,on?0:ROSA));b.setTextColor(on?-1:TINTA);b.setContentDescription(n+(on?", ligado":", desligado"));}
}
