import React, { useState } from 'react';

// Instrument Brand Colors
const COLORS = {
  strangeYellow: '#F3FE87',
  seaGreen: '#B5CCCD',
  dustPink: '#FFD1D7',
  boneWhite: '#FBF9ED',
  dark: '#1A1A1A',
  darkGray: '#2D2D2D',
  mediumGray: '#6B6B6B',
  lightGray: '#E5E5E5'
};

const serifFont = "Georgia, 'Times New Roman', serif";
const sansFont = "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

// Sample data structure for v3 - will be replaced by Google Sheets data
const ANALYSIS_DATA = {
  "analysisDate": "2026-02-22",
  "weeklySnapshot": {
    "totalAdsAnalyzed": 20,
    "newerAds": 0,
    "establishedAds": 20,
    "nikeCount": 18,
    "adidasCount": 2
  },
  "competitiveAwareness": {
    "nike": {
      "currentFocus": "Universal versatility positioning with bold, confident visual language",
      "campaignThemes": ["Up for it all", "Any time. Anywhere."],
      "visualDirection": "Clean product heroes on minimal backgrounds with strong contrast",
      "messagingTone": "Command-driven, aspirational, action-oriented"
    },
    "adidas": {
      "currentFocus": "Personal expression and lifestyle integration",
      "campaignThemes": ["Find your vibe", "Take it up a notch"],
      "visualDirection": "Lifestyle-forward imagery with product integration",
      "messagingTone": "Conversational, discovery-oriented, confidence-building"
    }
  },
  "winningCreativeAnalysis": [
    {
      "id": "1440158454293200",
      "competitor": "Nike",
      "daysRunning": 26,
      "platforms": 4,
      "imageUrl": "https://scontent-mia3-2.xx.fbcdn.net/v/t39.35426-6/603860279_698791809773671_5827994503706067971_n.jpg",
      "bodyText": "Get the gear that's up for it all. Any time. Anywhere.",
      "adLibraryUrl": "https://www.facebook.com/ads/library/?id=1440158454293200",
      "craftAnalysis": {
        "artDirection": "Centered product composition with generous negative space. Strong visual hierarchy leading from product to copy.",
        "typography": "Bold sans-serif headline with tight tracking. All caps treatment creates urgency and confidence.",
        "colorPalette": "High contrast black/white with product color as focal point. Clean, minimal palette.",
        "photographyStyle": "Studio product shot with dramatic lighting. Sharp focus, clean shadows.",
        "copyTone": "Command-driven opening with universal promise. Short, punchy, action-oriented."
      },
      "performanceContext": "26 days across 4 platforms suggests strong cross-platform engagement and proven creative effectiveness."
    },
    {
      "id": "1668323504544033",
      "competitor": "Nike",
      "daysRunning": 26,
      "platforms": 4,
      "imageUrl": "https://scontent-msp1-1.xx.fbcdn.net/v/t39.35426-6/605088825_1405451967906290_5902180073666408287_n.jpg",
      "bodyText": "Get the gear that's up for it all. Any time. Anywhere.",
      "adLibraryUrl": "https://www.facebook.com/ads/library/?id=1668323504544033",
      "craftAnalysis": {
        "artDirection": "Template scaling approach - same layout framework with different product. Maintains brand consistency.",
        "typography": "Identical type treatment to other campaign ads. System-level consistency.",
        "colorPalette": "Product color variation while maintaining overall palette discipline.",
        "photographyStyle": "Consistent studio setup across product variations. Unified lighting approach.",
        "copyTone": "Exact same copy across variants shows confidence in messaging."
      },
      "performanceContext": "Part of scaled campaign system running identical copy across 8+ products for 26 days."
    },
    {
      "id": "2051201072340712",
      "competitor": "Nike",
      "daysRunning": 24,
      "platforms": 4,
      "imageUrl": "https://scontent-lga3-1.xx.fbcdn.net/v/t39.35426-6/600355576_1803498070346549_8407268614957260053_n.jpg",
      "bodyText": "Get the gear that's up for it all. Any time. Anywhere.",
      "adLibraryUrl": "https://www.facebook.com/ads/library/?id=2051201072340712",
      "craftAnalysis": {
        "artDirection": "White background maximizes product pop. Asymmetric product placement creates dynamism.",
        "typography": "Consistent brand typography system. Copy positioned for optimal scan pattern.",
        "colorPalette": "Pure white background lets colorful product dominate. High contrast approach.",
        "photographyStyle": "Clean product isolation. Slight angle adds dimension without complexity.",
        "copyTone": "Repetition of winning message reinforces campaign recognition."
      },
      "performanceContext": "24 days of continuous investment across 4 platforms indicates strong ROAS."
    },
    {
      "id": "890373020454062",
      "competitor": "adidas",
      "daysRunning": 17,
      "platforms": 3,
      "imageUrl": "https://scontent-den2-1.xx.fbcdn.net/v/t39.35426-6/625886025_1180572594151444_9135983714884512515_n.jpg",
      "bodyText": "Find your vibe with the new Adidas Vibes",
      "adLibraryUrl": "https://www.facebook.com/ads/library/?id=890373020454062",
      "craftAnalysis": {
        "artDirection": "Lifestyle integration with product as part of scene rather than isolated hero.",
        "typography": "Softer, more approachable type treatment. Mixed case creates friendlier tone.",
        "colorPalette": "Warmer tones with lifestyle context. Product color harmonizes with environment.",
        "photographyStyle": "Lifestyle setting with natural lighting. Product in context of use.",
        "copyTone": "Discovery-oriented language. Personal ('your vibe') creates connection."
      },
      "performanceContext": "17 days across 3 platforms for new product launch shows solid traction."
    },
    {
      "id": "901234567890123",
      "competitor": "adidas",
      "daysRunning": 21,
      "platforms": 4,
      "imageUrl": "https://scontent-ord5-1.xx.fbcdn.net/v/t39.35426-6/example.jpg",
      "bodyText": "Take it up a notch in unmistakable adidas style",
      "adLibraryUrl": "https://www.facebook.com/ads/library/?id=901234567890123",
      "craftAnalysis": {
        "artDirection": "Dynamic angle with product in motion context. Energy-forward composition.",
        "typography": "Bold headline with brand name integration. Confident without being aggressive.",
        "colorPalette": "Brand colors prominent. Three-stripe identity clearly visible.",
        "photographyStyle": "Action-implied stillness. Product appears ready for movement.",
        "copyTone": "Aspiration + brand identity. 'Unmistakable' reinforces brand recognition."
      },
      "performanceContext": "21 days across 4 platforms indicates strong brand campaign performance."
    }
  ],
  "creativePatterns": {
    "copyApproaches": [
      {
        "pattern": "Command + Promise",
        "example": "Get the gear that's up for it all",
        "frequency": "60% of Nike ads",
        "observation": "Opens with action verb, follows with universal benefit. Creates urgency without discount language."
      },
      {
        "pattern": "Personal Discovery",
        "example": "Find your vibe with...",
        "frequency": "40% of adidas ads",
        "observation": "Positions purchase as self-expression. 'Your' creates ownership before transaction."
      },
      {
        "pattern": "Aspiration + Identity",
        "example": "Take it up a notch in unmistakable style",
        "frequency": "30% of adidas ads",
        "observation": "Combines improvement promise with brand distinctiveness."
      }
    ],
    "typographyTrends": [
      {
        "trend": "Bold Sans-Serif Headlines",
        "usage": "Nike consistently, adidas selectively",
        "observation": "High-impact, confident, scannable. Works across platforms and sizes.",
        "confidence": "High - 15 of 20 ads"
      },
      {
        "trend": "Mixed Case for Approachability",
        "usage": "adidas lifestyle campaigns",
        "observation": "Softer feel than all-caps. More conversational tone.",
        "confidence": "Medium - 5 ads showing pattern"
      }
    ],
    "colorPalettes": [
      {
        "palette": "High Contrast Minimal",
        "usage": "Nike product heroes",
        "mood": "Clean, premium, confident. Product becomes the color story.",
        "confidence": "High - dominant Nike approach"
      },
      {
        "palette": "Warm Lifestyle Tones",
        "usage": "adidas Vibes campaign",
        "mood": "Approachable, personal, lifestyle-forward.",
        "confidence": "Medium - emerging in new campaigns"
      }
    ],
    "layoutPatterns": [
      {
        "pattern": "Centered Product Hero",
        "description": "Product centered with copy below. Maximum product prominence.",
        "usage": "70% of all analyzed ads",
        "confidence": "High - dominant pattern"
      },
      {
        "pattern": "Lifestyle Integration",
        "description": "Product within context of use. Story-driven composition.",
        "usage": "25% of ads, primarily adidas",
        "confidence": "Medium - growing trend"
      }
    ],
    "photographyStyles": [
      {
        "style": "Clean Studio Product",
        "characteristics": "Sharp lighting, isolated product, minimal shadows, high detail",
        "usage": "Nike primary approach",
        "confidence": "High - 12 of 20 ads"
      },
      {
        "style": "Contextual Lifestyle",
        "characteristics": "Natural lighting, environment visible, product in use context",
        "usage": "adidas campaigns",
        "confidence": "Medium - 6 of 20 ads"
      }
    ]
  },
  "trendSignals": {
    "emerging": [
      {
        "trend": "Template Scaling Systems",
        "evidence": "Nike running identical copy across 8+ product variants simultaneously",
        "confidence": "High - clear strategic pattern across multiple ads"
      },
      {
        "trend": "Personal Discovery Messaging",
        "evidence": "adidas shifting toward 'find your' and 'your vibe' language",
        "confidence": "Medium - 4 ads showing this approach"
      },
      {
        "trend": "Video for New Launches",
        "evidence": "New product introductions using motion before static",
        "confidence": "Medium - early signal from Vibes campaign"
      }
    ],
    "declining": [
      {
        "trend": "Complex Lifestyle Imagery",
        "evidence": "Less multi-element compositions, more product isolation",
        "confidence": "Medium - shift visible over past 4 weeks"
      },
      {
        "trend": "Long-Form Copy",
        "evidence": "Shorter headlines, less body copy, more visual-first approach",
        "confidence": "High - consistent across both competitors"
      }
    ]
  },
  "opportunities": [
    {
      "observation": "Color as differentiator",
      "evidence": "Both competitors using neutral/minimal palettes. Colorful product on neutral = standard.",
      "context": "Brands with inherently colorful products could own bold background colors.",
      "referenceAdId": "1440158454293200",
      "referenceNote": "Nike uses clean white background — effective but expected. Bold colored backgrounds are absent."
    },
    {
      "observation": "Playful tone gap",
      "evidence": "Nike is commanding, adidas is aspirational. Neither is genuinely playful or humorous.",
      "context": "Opportunity for brands with playful positioning to stand out tonally.",
      "referenceAdId": "890373020454062",
      "referenceNote": "Even adidas 'Vibes' campaign stays aspirational rather than genuinely playful or fun."
    },
    {
      "observation": "Community/belonging messaging",
      "evidence": "Focus is individual ('you', 'your') rather than collective. No tribe/community angles.",
      "context": "Brands with strong community identity could differentiate with belonging messaging.",
      "referenceAdId": "901234567890123",
      "referenceNote": "All messaging is 'you'-focused. No 'we', no community, no belonging narrative."
    }
  ]
};

const competitorColors = { 'Nike': COLORS.dustPink, 'adidas': COLORS.strangeYellow };
const confidenceColors = { 'high': COLORS.seaGreen, 'medium': COLORS.strangeYellow, 'low': COLORS.dustPink };

// Instrument Logo Component
function InstrumentLogo({ color = 'white', height = 16 }) {
  return (
    <svg height={height} viewBox="0 0 423 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 42.1433H18.9645V1.05358H0V42.1433Z" fill={color}/>
      <path d="M22.3475 42.1433H40.0477V26.3817L48.4763 42.1433H67.3566V1.05358H49.6564V16.8152L41.2277 1.05358H22.3475V42.1433Z" fill={color}/>
      <path d="M89.035 43.1969C102.057 43.1969 108.252 38.1819 108.252 28.3203C108.252 21.0717 104.459 17.7002 94.1765 15.7616C88.5293 14.708 87.4336 14.1602 87.4336 12.7694C87.4336 12.0108 87.9814 11.6737 88.6136 11.6737C89.5407 11.6737 90.215 12.4323 90.215 13.4859V14.0759H107.789V13.6123C107.789 4.42505 101.004 0 88.5293 0C75.2963 0 69.7334 5.26791 69.7334 14.0337C69.7334 21.5352 73.5263 23.8953 83.5142 26.2131C89.5407 27.6039 90.8893 28.1096 90.8893 29.416C90.8893 30.0482 90.5522 30.6803 89.5829 30.6803C88.6136 30.6803 87.855 29.7532 87.855 28.6575V28.2782H69.0591V28.236C69.0591 38.1397 75.802 43.1969 89.035 43.1969Z" fill={color}/>
      <path d="M118.286 42.1433H137.25V17.7002H145.89V1.05358H109.309V17.7002H118.286V42.1433Z" fill={color}/>
      <path d="M148.86 42.1433H167.403V29.9218H167.487C169.594 29.9218 170.058 30.0903 170.058 32.2818V42.1433H188.601V33.5039C188.601 25.8339 186.915 24.2746 178.782 23.5581V23.3053C185.061 22.3781 188.769 19.8916 188.769 13.4859C188.769 4.80434 183.459 1.05358 169.931 1.05358H148.86V42.1433ZM168.583 20.1866H167.403V14.3709H168.583C169.721 14.3709 170.184 15.298 170.184 17.4052C170.184 19.3438 169.721 20.1866 168.583 20.1866Z" fill={color}/>
      <path d="M211.606 43.4076C225.261 43.4076 232.383 37.5497 232.383 23.3474V1.05358H213.123V25.4967C213.123 27.0982 212.913 27.8146 211.606 27.8146C210.3 27.8146 210.047 27.0982 210.047 25.4967V1.05358H190.787V23.3474C190.787 37.3811 196.266 43.4076 211.606 43.4076Z" fill={color}/>
      <path d="M235.78 42.1433H252.848V19.9759L258.58 42.1433H270.591L276.364 19.5545V42.1433H293.432V1.05358H268.821L265.028 17.9109L261.235 1.05358H235.78V42.1433Z" fill={color}/>
      <path d="M335.164 42.1433V27.4353H315.779V25.2017H335.164V17.3209H315.779V15.0873H335.164V1.05358H296.814V42.1433H335.164Z" fill={color}/>
      <path d="M338.546 42.1433H356.246V26.3817L364.675 42.1433H383.555V1.05358H365.855V16.8152L357.426 1.05358H338.546V42.1433Z" fill={color}/>
      <path d="M395.098 42.1433H414.063V17.7002H422.702V1.05358H386.122V17.7002H395.098V42.1433Z" fill={color}/>
    </svg>
  );
}

function SectionHeader({ title, subtitle }) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl mb-1" style={{ color: COLORS.dark, fontFamily: serifFont }}>{title}</h2>
      {subtitle && <p className="text-sm" style={{ color: COLORS.mediumGray }}>{subtitle}</p>}
    </div>
  );
}

function WeeklySnapshot({ data }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {[
        { label: 'Ads Analyzed', value: data.totalAdsAnalyzed },
        { label: 'Newer (8-14d)', value: data.newerAds, highlight: true },
        { label: 'Established (15-60d)', value: data.establishedAds },
        { label: 'Nike', value: data.nikeCount, border: COLORS.dustPink },
        { label: 'adidas', value: data.adidasCount, border: COLORS.strangeYellow }
      ].map(stat => (
        <div 
          key={stat.label} 
          className="rounded-lg p-4 text-center" 
          style={{ 
            backgroundColor: stat.highlight ? COLORS.strangeYellow + '40' : COLORS.boneWhite,
            borderLeft: stat.border ? `4px solid ${stat.border}` : 'none'
          }}
        >
          <div className="text-2xl font-bold" style={{ color: COLORS.dark }}>{stat.value}</div>
          <div className="text-xs" style={{ color: COLORS.darkGray }}>{stat.label}</div>
        </div>
      ))}
    </div>
  );
}

function CreativeCard({ ad }) {
  const [imgError, setImgError] = useState(false);
  const accent = competitorColors[ad.competitor] || COLORS.lightGray;
  
  return (
    <div className="rounded-lg overflow-hidden" style={{ backgroundColor: COLORS.boneWhite, borderLeft: `4px solid ${accent}` }}>
      <div className="h-48 bg-gray-100 relative">
        {!imgError && ad.imageUrl ? (
          <img src={ad.imageUrl} alt="Ad creative" className="w-full h-full object-cover" onError={() => setImgError(true)} />
        ) : (
          <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: COLORS.dark }}>
            <span className="text-sm" style={{ color: COLORS.mediumGray }}>{ad.hasVideo ? 'Video Ad' : 'Preview unavailable'}</span>
          </div>
        )}
        <div className="absolute top-2 left-2 flex gap-1">
          <span className="px-2 py-1 text-xs font-medium rounded" style={{ backgroundColor: accent, color: COLORS.dark }}>{ad.competitor}</span>
          <span className="px-2 py-1 text-xs rounded" style={{ backgroundColor: COLORS.dark, color: COLORS.boneWhite }}>{ad.daysRunning}d</span>
        </div>
      </div>
      <div className="p-4 space-y-3">
        <p className="text-sm font-medium" style={{ color: COLORS.dark }}>"{ad.bodyText}"</p>
        
        <div className="space-y-2 text-xs" style={{ color: COLORS.darkGray }}>
          <div><strong style={{ color: COLORS.dark }}>Art Direction:</strong> {ad.craftAnalysis.artDirection}</div>
          <div><strong style={{ color: COLORS.dark }}>Typography:</strong> {ad.craftAnalysis.typography}</div>
          <div><strong style={{ color: COLORS.dark }}>Color:</strong> {ad.craftAnalysis.colorPalette}</div>
          <div><strong style={{ color: COLORS.dark }}>Photography:</strong> {ad.craftAnalysis.photographyStyle}</div>
          <div><strong style={{ color: COLORS.dark }}>Copy Tone:</strong> {ad.craftAnalysis.copyTone}</div>
        </div>
        
        <div className="pt-3 border-t text-xs" style={{ borderColor: COLORS.lightGray }}>
          <strong style={{ color: COLORS.dark }}>Performance Context:</strong>
          <p style={{ color: COLORS.mediumGray }}>{ad.performanceContext}</p>
        </div>
        
        <a href={ad.adLibraryUrl} target="_blank" rel="noopener noreferrer" className="text-xs underline" style={{ color: COLORS.mediumGray }}>View in Ad Library →</a>
      </div>
    </div>
  );
}

function CompetitorCard({ name, data, accentColor }) {
  return (
    <div className="rounded-lg p-5" style={{ backgroundColor: COLORS.boneWhite, borderLeft: `4px solid ${accentColor}` }}>
      <h3 className="text-xl mb-3" style={{ color: COLORS.dark, fontFamily: serifFont }}>{name}</h3>
      <p className="text-sm mb-4" style={{ color: COLORS.darkGray }}>{data.currentFocus}</p>
      <div className="space-y-4">
        <div>
          <span className="text-xs uppercase tracking-wider" style={{ color: COLORS.mediumGray }}>Campaign Themes</span>
          <div className="flex flex-wrap gap-2 mt-1">
            {data.campaignThemes?.map((theme, i) => (
              <span key={i} className="text-xs px-2 py-1 rounded" style={{ backgroundColor: accentColor + '40', color: COLORS.dark }}>"{theme}"</span>
            ))}
          </div>
        </div>
        <div>
          <span className="text-xs uppercase tracking-wider" style={{ color: COLORS.mediumGray }}>Visual Direction</span>
          <p className="text-sm mt-1" style={{ color: COLORS.darkGray }}>{data.visualDirection}</p>
        </div>
        <div>
          <span className="text-xs uppercase tracking-wider" style={{ color: COLORS.mediumGray }}>Messaging Tone</span>
          <p className="text-sm mt-1" style={{ color: COLORS.darkGray }}>{data.messagingTone}</p>
        </div>
      </div>
    </div>
  );
}

function PatternCard({ pattern, type }) {
  const confidence = pattern.confidence?.toLowerCase().split(' ')[0] || 'medium';
  return (
    <div className="rounded-lg p-4" style={{ backgroundColor: COLORS.boneWhite }}>
      <div className="flex justify-between items-start mb-2">
        <span className="font-medium text-sm" style={{ color: COLORS.dark }}>{pattern.pattern || pattern.trend || pattern.palette || pattern.style}</span>
        {pattern.confidence && (
          <span className="text-xs px-2 py-0.5 rounded" style={{ backgroundColor: confidenceColors[confidence] + '60', color: COLORS.dark }}>
            {pattern.confidence}
          </span>
        )}
      </div>
      {pattern.example && <p className="text-xs italic mb-2" style={{ color: COLORS.darkGray }}>"{pattern.example}"</p>}
      {pattern.description && <p className="text-xs mb-2" style={{ color: COLORS.darkGray }}>{pattern.description}</p>}
      {pattern.characteristics && <p className="text-xs mb-2" style={{ color: COLORS.darkGray }}>{pattern.characteristics}</p>}
      {pattern.mood && <p className="text-xs mb-2" style={{ color: COLORS.darkGray }}>{pattern.mood}</p>}
      <p className="text-xs" style={{ color: COLORS.mediumGray }}>{pattern.frequency || pattern.usage}</p>
      {pattern.observation && <p className="text-xs mt-2" style={{ color: COLORS.seaGreen }}>{pattern.observation}</p>}
    </div>
  );
}

function TrendCard({ trend, type }) {
  const confidence = trend.confidence?.toLowerCase().split(' ')[0] || 'medium';
  const isEmerging = type === 'emerging';
  return (
    <div className="rounded-lg p-4" style={{ backgroundColor: isEmerging ? COLORS.seaGreen + '20' : COLORS.dustPink + '20' }}>
      <div className="flex items-start gap-2 mb-2">
        <span className="text-lg">{isEmerging ? '↗' : '↘'}</span>
        <span className="font-medium text-sm" style={{ color: COLORS.dark }}>{trend.trend}</span>
      </div>
      <p className="text-xs mb-2" style={{ color: COLORS.darkGray }}>{trend.evidence}</p>
      <span className="text-xs px-2 py-0.5 rounded" style={{ backgroundColor: confidenceColors[confidence] + '60', color: COLORS.dark }}>
        {trend.confidence}
      </span>
    </div>
  );
}

function OpportunityCard({ opportunity, index, referenceAd }) {
  const [imgError, setImgError] = useState(false);
  const accent = referenceAd ? competitorColors[referenceAd.competitor] : COLORS.lightGray;
  
  return (
    <div className="rounded-lg overflow-hidden flex" style={{ backgroundColor: COLORS.boneWhite }}>
      {referenceAd && (
        <div className="w-32 flex-shrink-0 relative">
          {!imgError && referenceAd.imageUrl ? (
            <img src={referenceAd.imageUrl} alt="Reference ad" className="w-full h-full object-cover" onError={() => setImgError(true)} />
          ) : (
            <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: COLORS.dark }}>
              <span className="text-xs" style={{ color: COLORS.mediumGray }}>Preview</span>
            </div>
          )}
          <div className="absolute top-1 left-1">
            <span className="px-1.5 py-0.5 text-xs font-medium rounded" style={{ backgroundColor: accent, color: COLORS.dark }}>{referenceAd.competitor}</span>
          </div>
        </div>
      )}
      <div className="flex-1 p-4 flex gap-4">
        <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold" style={{ backgroundColor: COLORS.strangeYellow, color: COLORS.dark }}>
          {index + 1}
        </div>
        <div className="flex-1">
          <p className="font-medium text-sm mb-1" style={{ color: COLORS.dark }}>{opportunity.observation}</p>
          <p className="text-xs mb-2" style={{ color: COLORS.darkGray }}><strong>Evidence:</strong> {opportunity.evidence}</p>
          <p className="text-xs mb-2" style={{ color: COLORS.seaGreen }}><strong>Context:</strong> {opportunity.context}</p>
          {opportunity.referenceNote && (
            <p className="text-xs italic pt-2 border-t" style={{ color: COLORS.mediumGray, borderColor: COLORS.lightGray }}>
              <strong>Reference:</strong> {opportunity.referenceNote}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CompetitorIntelligenceDashboard() {
  const [activeTab, setActiveTab] = useState('creative');
  const data = ANALYSIS_DATA;

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5F5F0', fontFamily: sansFont }}>
      {/* Header */}
      <header style={{ backgroundColor: COLORS.dark }}>
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <InstrumentLogo color={COLORS.boneWhite} height={18} />
              <div className="h-8 w-px" style={{ backgroundColor: COLORS.darkGray }}></div>
              <div>
                <h1 className="text-xl" style={{ color: COLORS.boneWhite, fontFamily: serifFont }}>Competitor Creative Analysis</h1>
                <p className="text-xs" style={{ color: COLORS.mediumGray }}>Nike vs adidas • Weekly Briefing</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs" style={{ color: COLORS.mediumGray }}>Week of</div>
              <div className="text-sm font-medium" style={{ color: COLORS.boneWhite }}>{data.analysisDate}</div>
            </div>
          </div>
        </div>
      </header>

      {/* Weekly Snapshot */}
      <div className="max-w-7xl mx-auto px-6 py-5">
        <WeeklySnapshot data={data.weeklySnapshot} />
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-40 border-b" style={{ backgroundColor: COLORS.boneWhite, borderColor: COLORS.lightGray }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-1 overflow-x-auto">
            {[
              { id: 'creative', label: 'Winning Creative' },
              { id: 'awareness', label: 'Competitive Awareness' },
              { id: 'patterns', label: 'Creative Patterns' },
              { id: 'trends', label: 'Trends' },
              { id: 'opportunities', label: 'Opportunities' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="px-4 py-3 text-sm font-medium border-b-2 whitespace-nowrap transition-colors"
                style={{
                  borderColor: activeTab === tab.id ? COLORS.dark : 'transparent',
                  color: activeTab === tab.id ? COLORS.dark : COLORS.mediumGray
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Winning Creative Gallery */}
        {activeTab === 'creative' && (
          <div>
            <SectionHeader title="Winning Creative Gallery" subtitle="Top performing ads with deep craft analysis" />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {data.winningCreativeAnalysis?.map((ad, i) => (
                <CreativeCard key={i} ad={ad} />
              ))}
            </div>
          </div>
        )}

        {/* Competitive Awareness */}
        {activeTab === 'awareness' && (
          <div>
            <SectionHeader title="Competitive Awareness" subtitle="What each competitor is doing right now" />
            <div className="grid md:grid-cols-2 gap-5">
              <CompetitorCard name="Nike" data={data.competitiveAwareness?.nike} accentColor={COLORS.dustPink} />
              <CompetitorCard name="adidas" data={data.competitiveAwareness?.adidas} accentColor={COLORS.strangeYellow} />
            </div>
          </div>
        )}

        {/* Creative Patterns */}
        {activeTab === 'patterns' && (
          <div className="space-y-10">
            <div>
              <SectionHeader title="Copy Approaches" subtitle="Messaging patterns in market" />
              <div className="grid md:grid-cols-3 gap-4">
                {data.creativePatterns?.copyApproaches?.map((p, i) => (
                  <PatternCard key={i} pattern={p} type="copy" />
                ))}
              </div>
            </div>
            
            <div>
              <SectionHeader title="Typography Trends" subtitle="Type treatments we're seeing" />
              <div className="grid md:grid-cols-2 gap-4">
                {data.creativePatterns?.typographyTrends?.map((p, i) => (
                  <PatternCard key={i} pattern={p} type="typography" />
                ))}
              </div>
            </div>
            
            <div>
              <SectionHeader title="Color Palettes" subtitle="Color approaches in use" />
              <div className="grid md:grid-cols-2 gap-4">
                {data.creativePatterns?.colorPalettes?.map((p, i) => (
                  <PatternCard key={i} pattern={p} type="color" />
                ))}
              </div>
            </div>
            
            <div>
              <SectionHeader title="Layout Patterns" subtitle="Composition approaches" />
              <div className="grid md:grid-cols-2 gap-4">
                {data.creativePatterns?.layoutPatterns?.map((p, i) => (
                  <PatternCard key={i} pattern={p} type="layout" />
                ))}
              </div>
            </div>
            
            <div>
              <SectionHeader title="Photography Styles" subtitle="Image approaches in market" />
              <div className="grid md:grid-cols-2 gap-4">
                {data.creativePatterns?.photographyStyles?.map((p, i) => (
                  <PatternCard key={i} pattern={p} type="photography" />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Trends */}
        {activeTab === 'trends' && (
          <div className="space-y-8">
            <div>
              <SectionHeader title="Emerging Trends" subtitle="What's gaining momentum" />
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.trendSignals?.emerging?.map((t, i) => (
                  <TrendCard key={i} trend={t} type="emerging" />
                ))}
              </div>
            </div>
            <div>
              <SectionHeader title="Declining Trends" subtitle="What's fading out" />
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.trendSignals?.declining?.map((t, i) => (
                  <TrendCard key={i} trend={t} type="declining" />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Opportunities */}
        {activeTab === 'opportunities' && (
          <div>
            <SectionHeader title="Opportunities" subtitle="White space and gaps in the competitive landscape" />
            <div className="space-y-4">
              {data.opportunities?.map((opp, i) => {
                const referenceAd = data.winningCreativeAnalysis?.find(ad => ad.id === opp.referenceAdId);
                return <OpportunityCard key={i} opportunity={opp} index={i} referenceAd={referenceAd} />;
              })}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t py-5" style={{ borderColor: COLORS.lightGray }}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <InstrumentLogo color={COLORS.mediumGray} height={12} />
            <span className="text-xs" style={{ color: COLORS.mediumGray }}>Creative Intelligence • Monday Briefing</span>
          </div>
          <span className="text-xs" style={{ color: COLORS.mediumGray }}>Auto-updated weekly</span>
        </div>
      </footer>
    </div>
  );
}
