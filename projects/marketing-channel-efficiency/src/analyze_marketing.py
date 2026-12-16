from pathlib import Path
import pandas as pd
import matplotlib.pyplot as plt
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'outputs'; OUT.mkdir(exist_ok=True)
df=pd.read_csv(ROOT/'data'/'campaign_performance.csv',parse_dates=['date'])
required=['date','campaign','campaign_type','channel','impressions','clicks','spend','conversions','revenue']
if df[required].isna().any().any(): raise ValueError('Missing required values')
if (df[['impressions','clicks','spend','conversions','revenue']]<0).any().any(): raise ValueError('Negative metrics')
if (df.clicks>df.impressions).any() or (df.conversions>df.clicks).any(): raise ValueError('Invalid funnel ordering')
if df.duplicated(['date','campaign','channel']).any(): raise ValueError('Duplicate campaign/date/channel')
g=df.groupby('channel',as_index=False).agg(campaign_month_records=('campaign','size'),impressions=('impressions','sum'),clicks=('clicks','sum'),spend=('spend','sum'),conversions=('conversions','sum'),revenue=('revenue','sum'))
g['ctr_pct']=100*g.clicks/g.impressions; g['conversion_rate_pct']=100*g.conversions/g.clicks
g['cpc']=g.spend/g.clicks; g['cpa']=g.spend/g.conversions; g['roas']=g.revenue/g.spend
g['spend_share_pct']=100*g.spend/g.spend.sum(); g['revenue_share_pct']=100*g.revenue/g.revenue.sum()
g.to_csv(OUT/'channel_summary.csv',index=False,float_format='%.4f')
df['month']=df.date.dt.to_period('M').astype(str)
m=df.groupby('month',as_index=False).agg(campaign_month_records=('campaign','size'),spend=('spend','sum'),attributed_revenue=('revenue','sum'),conversions=('conversions','sum'))
m['roas']=m.attributed_revenue/m.spend; m.to_csv(OUT/'monthly_summary.csv',index=False,float_format='%.4f')
fig,ax=plt.subplots(figsize=(9,5)); p=g.sort_values('roas'); ax.barh(p.channel,p.roas); ax.set_xlabel('Attributed revenue / spend (x)'); ax.set_title('Attributed ROAS by channel — synthetic data'); ax.grid(axis='x',alpha=.2); fig.tight_layout(); fig.savefig(OUT/'channel_roas.png',dpi=170); fig.savefig(OUT/'channel_roas.svg'); plt.close(fig)
fig,ax=plt.subplots(figsize=(9,5)); ax.plot(m.month,m.roas,marker='o'); ax.set_ylabel('Attributed ROAS (x)'); ax.set_title('Monthly attributed ROAS — synthetic data'); ax.tick_params(axis='x',rotation=45); ax.grid(alpha=.2); fig.tight_layout(); fig.savefig(OUT/'monthly_roas.png',dpi=170); fig.savefig(OUT/'monthly_roas.svg'); plt.close(fig)
print(f'Validated {len(df)} campaign-month records across {df.channel.nunique()} channels')
print(f'Blended attributed ROAS: {df.revenue.sum()/df.spend.sum():.2f}x')
