import React from 'react';
import type { DiagramType } from '../types/curriculum';

/* 1. Programming: Binary to Decimal Conversion */
const RevProgBinarySVG: React.FC = () => {
  const weights = [128, 64, 32, 16, 8, 4, 2, 1];
  const bits = [1, 1, 0, 0, 1, 0, 0, 1]; // 201
  return (
    <svg viewBox="0 0 760 280" className="w-full h-auto" role="img" aria-label="مخطط التحويل من النظام الثنائي إلى العشري">
      <rect x="6" y="6" width="748" height="268" rx="16" className="fill-white dark:fill-[#1A1628]" stroke="#DDD6FE" strokeWidth="1.5" />
      <text x="380" y="34" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="15" fontWeight="800">
        قاعدة أوزان النظام الثنائي (المضاعفات من اليمين إلى اليسار)
      </text>

      {/* Weight Boxes & Bits */}
      {weights.map((w, idx) => {
        const x = 66 + idx * 80;
        const active = bits[idx] === 1;
        return (
          <g key={w}>
            <rect
              x={x}
              y="56"
              width="68"
              height="38"
              rx="8"
              fill={active ? '#6D28D9' : '#F1F5F9'}
              className={active ? '' : 'dark:fill-[#262138]'}
              stroke={active ? '#5B21B6' : '#CBD5E1'}
              strokeWidth="1.5"
            />
            <text x={x + 34} y="80" textAnchor="middle" fill={active ? '#FFFFFF' : '#64748B'} fontSize="14" fontWeight="800">
              {w}
            </text>

            <rect
              x={x}
              y="104"
              width="68"
              height="36"
              rx="8"
              fill={active ? '#D1FAE5' : '#FFFFFF'}
              className={active ? 'dark:fill-emerald-950/60' : 'dark:fill-[#1F1A30]'}
              stroke={active ? '#059669' : '#CBD5E1'}
              strokeWidth="1.5"
            />
            <text
              x={x + 34}
              y="128"
              textAnchor="middle"
              fill={active ? '#059669' : '#94A3B8'}
              className={active ? 'dark:fill-emerald-300' : ''}
              fontSize="16"
              fontWeight="800"
            >
              {bits[idx]}
            </text>
            <text x={x + 34} y="158" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400" fontSize="11">
              {active ? `+${w}` : '0'}
            </text>
          </g>
        );
      })}

      {/* Summary Formula */}
      <rect x="44" y="182" width="672" height="72" rx="12" className="fill-violet-50/90 dark:fill-violet-950/40" stroke="#8B5CF6" strokeWidth="1.5" />
      <text x="380" y="210" textAnchor="middle" className="fill-[#6D28D9] dark:fill-violet-200" fontSize="14.5" fontWeight="800">
        مثال المحلول: (11001001)₂ = 128 + 64 + 8 + 1 = 201 بالنظام العشري
      </text>
      <text x="380" y="236" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="12.5">
        تطبيق إضافي: (1111000)₂ = 64 + 32 + 16 + 8 = 120   |   (1100)₂ = 8 + 4 = 12   |   (10000)₂ = 16
      </text>
    </svg>
  );
};

/* 2. Programming: C# Variable & Array Anatomy */
const RevProgCSharpSVG: React.FC = () => (
  <svg viewBox="0 0 760 285" className="w-full h-auto" role="img" aria-label="تشريح المتغيرات والمصفوفات في لغة C#">
    <rect x="6" y="6" width="748" height="273" rx="16" className="fill-white dark:fill-[#1A1628]" stroke="#DDD6FE" strokeWidth="1.5" />
    <text x="380" y="34" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="15" fontWeight="800">
      تشريح جملة الإعلان عن متغير وفهرسة المصفوفات في #C
    </text>

    {/* Top: string name = "Aly"; */}
    <rect x="40" y="52" width="680" height="82" rx="12" className="fill-slate-50 dark:fill-[#221D35]" stroke="#6D28D9" strokeWidth="1.5" />
    {[
      { label: '1. نوع البيانات', token: 'string', x: 105, w: 92, color: '#6D28D9' },
      { label: '2. اسم المتغير', token: 'name', x: 215, w: 86, color: '#059669' },
      { label: '3. إسناد', token: '=', x: 315, w: 50, color: '#881337' },
      { label: '4 & 5. النص داخل تنصيص', token: '"Aly"', x: 382, w: 120, color: '#6D28D9' },
      { label: '6. نهاية السطر', token: ';', x: 518, w: 54, color: '#881337' },
    ].map((p) => (
      <g key={p.label}>
        <rect x={p.x} y="76" width={p.w} height="34" rx="8" fill={p.color} />
        <text x={p.x + p.w / 2} y="98" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          {p.token}
        </text>
        <text x={p.x + p.w / 2} y="68" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="10.5" fontWeight="700">
          {p.label}
        </text>
      </g>
    ))}
    <text x="645" y="98" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200" fontSize="12" fontWeight="700">
      متغير نصي قياسي
    </text>

    {/* Bottom: Array Indexing */}
    <text x="380" y="162" textAnchor="middle" className="fill-[#881337] dark:fill-rose-300" fontSize="13.5" fontWeight="800">
      فهرسة المصفوفة: int[] ages = &#123; 29, 30, 31, 32 &#125;;   (تبدأ الفهارس دائماً من الصفر 0)
    </text>
    {[29, 30, 31, 32].map((val, idx) => {
      const x = 140 + idx * 124;
      return (
        <g key={idx}>
          <rect x={x} y="178" width="104" height="44" rx="10" className="fill-emerald-50 dark:fill-emerald-950/60" stroke="#059669" strokeWidth="2" />
          <text x={x + 52} y="206" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="16" fontWeight="800">
            {val}
          </text>
          <text x={x + 52} y="242" textAnchor="middle" fill="#6D28D9" className="dark:fill-violet-300" fontSize="12" fontWeight="700">
            ages[{idx}]
          </text>
        </g>
      );
    })}
    <text x="380" y="266" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400" fontSize="11.5">
      ages.Length = 4   |   أكبر فهرس متاح = Length − 1 = 3   |   Console.WriteLine() للطباعة
    </text>
  </svg>
);

/* Helper for Revision ERDs */
const ERDEntityBox: React.FC<{ x: number; y: number; w?: number; label: string }> = ({ x, y, w = 136, label }) => (
  <g>
    <rect x={x} y={y} width={w} height="44" rx="8" className="fill-emerald-50 dark:fill-emerald-950/60" stroke="#059669" strokeWidth="2.2" />
    <text x={x + w / 2} y={y + 27} textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="15" fontWeight="800">
      {label}
    </text>
  </g>
);

const ERDAttrOval: React.FC<{ cx: number; cy: number; rx?: number; label: string; isPK?: boolean }> = ({
  cx,
  cy,
  rx = 58,
  label,
  isPK = false,
}) => (
  <g>
    <ellipse
      cx={cx}
      cy={cy}
      rx={rx}
      ry="19"
      className={isPK ? 'fill-violet-50 dark:fill-violet-950/70' : 'fill-white dark:fill-[#221D35]'}
      stroke={isPK ? '#6D28D9' : '#059669'}
      strokeWidth={isPK ? '2.1' : '1.6'}
    />
    <text
      x={cx}
      y={cy + 4}
      textAnchor="middle"
      className={isPK ? 'fill-[#6D28D9] dark:fill-violet-200' : 'fill-slate-800 dark:fill-slate-200'}
      fontSize="12"
      fontWeight={isPK ? '800' : '600'}
    >
      {label}
    </text>
    {isPK && <line x1={cx - rx + 16} y1={cy + 9} x2={cx + rx - 16} y2={cy + 9} stroke="#6D28D9" strokeWidth="1.5" />}
  </g>
);

const RevDbErdStudentSVG: React.FC = () => (
  <svg viewBox="0 0 760 275" className="w-full h-auto" role="img" aria-label="ERD الطلاب والمواد الدراسية M:M">
    <rect x="6" y="6" width="748" height="263" rx="16" className="fill-white dark:fill-[#1A1628]" stroke="#DDD6FE" strokeWidth="1.5" />
    {/* Connectors */}
    <line x1="590" y1="115" x2="660" y2="55" stroke="#059669" strokeWidth="1.6" />
    <line x1="590" y1="115" x2="520" y2="55" stroke="#059669" strokeWidth="1.6" />
    <line x1="590" y1="159" x2="660" y2="218" stroke="#059669" strokeWidth="1.6" />
    <line x1="590" y1="159" x2="520" y2="218" stroke="#059669" strokeWidth="1.6" />

    <line x1="170" y1="115" x2="242" y2="55" stroke="#059669" strokeWidth="1.6" />
    <line x1="170" y1="115" x2="98" y2="55" stroke="#059669" strokeWidth="1.6" />
    <line x1="170" y1="159" x2="170" y2="218" stroke="#059669" strokeWidth="1.6" />
    <line x1="238" y1="137" x2="522" y2="137" stroke="#059669" strokeWidth="2.2" />

    <text x="498" y="127" fill="#6D28D9" fontSize="18" fontWeight="800">M</text>
    <text x="252" y="127" fill="#6D28D9" fontSize="18" fontWeight="800">M</text>

    <ERDEntityBox x={522} y={115} label="الطلاب" />
    <polygon points="380,104 442,137 380,170 318,137" className="fill-violet-50 dark:fill-violet-950/70" stroke="#6D28D9" strokeWidth="2.2" />
    <text x="380" y="142" textAnchor="middle" className="fill-[#6D28D9] dark:fill-violet-200" fontSize="15" fontWeight="800">يدرس</text>
    <ERDEntityBox x={102} y={115} label="المواد الدراسية" />

    <ERDAttrOval cx={660} cy={50} label="اسم الطالب" />
    <ERDAttrOval cx={520} cy={50} label="كود الطالب (PK)" isPK />
    <ERDAttrOval cx={660} cy={222} label="المرحلة الدراسية" />
    <ERDAttrOval cx={520} cy={222} label="الشعبة" />

    <ERDAttrOval cx={242} cy={50} label="اسم المادة" />
    <ERDAttrOval cx={98} cy={50} label="كود المادة (PK)" isPK />
    <ERDAttrOval cx={170} cy={222} label="عدد الساعات" />
  </svg>
);

const RevDbErdDeptSVG: React.FC = () => (
  <svg viewBox="0 0 760 275" className="w-full h-auto" role="img" aria-label="ERD الأقسام والموظفين 1:M">
    <rect x="6" y="6" width="748" height="263" rx="16" className="fill-white dark:fill-[#1A1628]" stroke="#DDD6FE" strokeWidth="1.5" />
    <line x1="590" y1="115" x2="660" y2="55" stroke="#059669" strokeWidth="1.6" />
    <line x1="590" y1="115" x2="520" y2="55" stroke="#059669" strokeWidth="1.6" />
    <line x1="590" y1="159" x2="660" y2="218" stroke="#059669" strokeWidth="1.6" />
    <line x1="590" y1="159" x2="520" y2="218" stroke="#059669" strokeWidth="1.6" />

    <line x1="170" y1="115" x2="242" y2="55" stroke="#059669" strokeWidth="1.6" />
    <line x1="170" y1="115" x2="98" y2="55" stroke="#059669" strokeWidth="1.6" />
    <line x1="170" y1="159" x2="242" y2="218" stroke="#059669" strokeWidth="1.6" />
    <line x1="170" y1="159" x2="98" y2="218" stroke="#059669" strokeWidth="1.6" />
    <line x1="238" y1="137" x2="522" y2="137" stroke="#059669" strokeWidth="2.2" />

    <text x="500" y="127" fill="#881337" fontSize="18" fontWeight="800">1</text>
    <text x="252" y="127" fill="#6D28D9" fontSize="18" fontWeight="800">M</text>

    <ERDEntityBox x={522} y={115} label="الأقسام" />
    <polygon points="380,104 442,137 380,170 318,137" className="fill-violet-50 dark:fill-violet-950/70" stroke="#6D28D9" strokeWidth="2.2" />
    <text x="380" y="142" textAnchor="middle" className="fill-[#6D28D9] dark:fill-violet-200" fontSize="15" fontWeight="800">يعمل</text>
    <ERDEntityBox x={102} y={115} label="الموظفين" />

    <ERDAttrOval cx={660} cy={50} label="اسم القسم" />
    <ERDAttrOval cx={520} cy={50} label="كود القسم (PK)" isPK />
    <ERDAttrOval cx={660} cy={222} label="عدد الأقسام" />
    <ERDAttrOval cx={520} cy={222} label="رقم القسم" />

    <ERDAttrOval cx={242} cy={50} label="اسم الموظف" />
    <ERDAttrOval cx={98} cy={50} label="كود الموظف (PK)" isPK />
    <ERDAttrOval cx={242} cy={222} label="العنوان" />
    <ERDAttrOval cx={98} cy={222} label="التليفون" />
  </svg>
);

const RevDbErdHeadSVG: React.FC = () => (
  <svg viewBox="0 0 760 270" className="w-full h-auto" role="img" aria-label="ERD رئيس القسم والأقسام 1:1">
    <rect x="6" y="6" width="748" height="258" rx="16" className="fill-white dark:fill-[#1A1628]" stroke="#DDD6FE" strokeWidth="1.5" />
    <line x1="590" y1="112" x2="660" y2="54" stroke="#059669" strokeWidth="1.6" />
    <line x1="590" y1="112" x2="520" y2="54" stroke="#059669" strokeWidth="1.6" />
    <line x1="590" y1="156" x2="660" y2="214" stroke="#059669" strokeWidth="1.6" />
    <line x1="590" y1="156" x2="520" y2="214" stroke="#059669" strokeWidth="1.6" />

    <line x1="170" y1="112" x2="242" y2="54" stroke="#059669" strokeWidth="1.6" />
    <line x1="170" y1="112" x2="98" y2="54" stroke="#059669" strokeWidth="1.6" />
    <line x1="170" y1="156" x2="170" y2="214" stroke="#059669" strokeWidth="1.6" />
    <line x1="238" y1="134" x2="522" y2="134" stroke="#059669" strokeWidth="2.2" />

    <text x="500" y="124" fill="#881337" fontSize="18" fontWeight="800">1</text>
    <text x="252" y="124" fill="#881337" fontSize="18" fontWeight="800">1</text>

    <ERDEntityBox x={522} y={112} label="رئيس القسم" />
    <polygon points="380,101 442,134 380,167 318,134" className="fill-violet-50 dark:fill-violet-950/70" stroke="#6D28D9" strokeWidth="2.2" />
    <text x="380" y="139" textAnchor="middle" className="fill-[#6D28D9] dark:fill-violet-200" fontSize="15" fontWeight="800">يدير</text>
    <ERDEntityBox x={102} y={112} label="الأقسام" />

    <ERDAttrOval cx={660} cy={48} label="الاسم" />
    <ERDAttrOval cx={520} cy={48} label="كود الرئيس (PK)" isPK />
    <ERDAttrOval cx={660} cy={218} label="التليفون" />
    <ERDAttrOval cx={520} cy={218} label="رقم الرئيس" />

    <ERDAttrOval cx={242} cy={48} label="الاسم" />
    <ERDAttrOval cx={98} cy={48} label="كود القسم (PK)" isPK />
    <ERDAttrOval cx={170} cy={218} label="التليفون" />
  </svg>
);

const RevDbErdCitizenSVG: React.FC = () => (
  <svg viewBox="0 0 760 275" className="w-full h-auto" role="img" aria-label="ERD المواطن وجواز السفر 1:1">
    <rect x="6" y="6" width="748" height="263" rx="16" className="fill-white dark:fill-[#1A1628]" stroke="#A7F3D0" strokeWidth="1.5" />
    <line x1="590" y1="115" x2="660" y2="54" stroke="#059669" strokeWidth="1.6" />
    <line x1="590" y1="115" x2="520" y2="54" stroke="#059669" strokeWidth="1.6" />
    <line x1="590" y1="159" x2="668" y2="218" stroke="#059669" strokeWidth="1.6" />
    <line x1="590" y1="159" x2="565" y2="218" stroke="#059669" strokeWidth="1.6" />
    <line x1="590" y1="159" x2="462" y2="218" stroke="#059669" strokeWidth="1.6" />

    <line x1="170" y1="115" x2="242" y2="54" stroke="#059669" strokeWidth="1.6" />
    <line x1="170" y1="115" x2="98" y2="54" stroke="#059669" strokeWidth="1.6" />
    <line x1="238" y1="137" x2="522" y2="137" stroke="#059669" strokeWidth="2.2" />

    <text x="500" y="127" fill="#881337" fontSize="18" fontWeight="800">1</text>
    <text x="252" y="127" fill="#881337" fontSize="18" fontWeight="800">1</text>

    <ERDEntityBox x={522} y={115} label="المواطن" />
    <polygon points="380,104 442,137 380,170 318,137" className="fill-violet-50 dark:fill-violet-950/70" stroke="#6D28D9" strokeWidth="2.2" />
    <text x="380" y="142" textAnchor="middle" className="fill-[#6D28D9] dark:fill-violet-200" fontSize="15" fontWeight="800">يمتلك</text>
    <ERDEntityBox x={102} y={115} label="جواز السفر" />

    <ERDAttrOval cx={660} cy={48} label="الاسم" />
    <ERDAttrOval cx={520} cy={48} label="الرقم القومي (PK)" isPK rx={62} />
    <ERDAttrOval cx={680} cy={222} label="العنوان" rx={48} />
    <ERDAttrOval cx={568} cy={222} label="تاريخ الميلاد" rx={52} />
    <ERDAttrOval cx={452} cy={222} label="المسمى الوظيفي" rx={54} />

    <ERDAttrOval cx={242} cy={48} label="تاريخ الإصدار" />
    <ERDAttrOval cx={98} cy={48} label="كود الجواز (PK)" isPK />
  </svg>
);

/* Animal Production Diagrams (5) */
const RevAnimalChickenSVG: React.FC = () => (
  <svg viewBox="0 0 760 280" className="w-full h-auto" role="img" aria-label="الجهاز الهضمي للدجاج">
    <rect x="6" y="6" width="748" height="268" rx="16" className="fill-white dark:fill-[#1A1628]" stroke="#FBCFE8" strokeWidth="1.5" />
    <text x="380" y="34" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="15" fontWeight="800">
      الجهاز الهضمي للطيور (الدجاج) — خالٍ من الأسنان · معدة غدية + قانصة عضلية
    </text>
    {/* Digestive track flow from top-right to bottom-left */}
    {[
      { title: '١. المنقار والمريء', sub: 'التقاط الغذاء دون مضغ', x: 600, y: 60, c: '#881337' },
      { title: '٢. الحوصلة', sub: 'تخزين الغذاء وترطيبه', x: 440, y: 60, c: '#6D28D9' },
      { title: '٣. المعدة الغدية', sub: 'الجزء الأمامي (إفراز الإنزيمات)', x: 260, y: 60, c: '#059669' },
      { title: '٤. القانصة العضلية', sub: 'الجزء الخلفي (طحن الغذاء)', x: 60, y: 60, c: '#BE123C' },
      { title: '٥. الاثني عشر والبنكرياس', sub: 'والكبد والحوصلة المرارية', x: 100, y: 168, c: '#6D28D9' },
      { title: '٦. الأمعاء الدقيقة', sub: 'امتصاص العناصر الغذائية', x: 310, y: 168, c: '#059669' },
      { title: '٧. الأعوران والمجمع', sub: 'نهاية الأمعاء الغليظة وفتحة الإخراج', x: 520, y: 168, c: '#881337' },
    ].map((n, i) => (
      <g key={n.title}>
        {i < 3 && <line x1={n.x} y1="90" x2={n.x - 36} y2="90" stroke="#94A3B8" strokeWidth="2.2" />}
        {i === 3 && <path d="M 135 120 Q 135 144 170 168" fill="none" stroke="#94A3B8" strokeWidth="2.2" />}
        {i >= 4 && i < 6 && <line x1={n.x + 170} y1="198" x2={n.x + 210} y2="198" stroke="#94A3B8" strokeWidth="2.2" />}
        <rect x={n.x} y={n.y} width={i >= 4 ? 175 : 138} height="60" rx="12" className="fill-slate-50 dark:fill-[#221D35]" stroke={n.c} strokeWidth="2" />
        <text x={n.x + (i >= 4 ? 87 : 69)} y={n.y + 25} textAnchor="middle" fill={n.c} fontSize="13" fontWeight="800">{n.title}</text>
        <text x={n.x + (i >= 4 ? 87 : 69)} y={n.y + 45} textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="10.8">{n.sub}</text>
      </g>
    ))}
  </svg>
);

const RevAnimalRabbitSVG: React.FC = () => (
  <svg viewBox="0 0 760 270" className="w-full h-auto" role="img" aria-label="الجهاز الهضمي في الأرنب">
    <rect x="6" y="6" width="748" height="258" rx="16" className="fill-white dark:fill-[#1A1628]" stroke="#DDD6FE" strokeWidth="1.5" />
    <text x="380" y="34" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="15" fontWeight="800">
      الجهاز الهضمي في الأرنب (وحيد المعدة + أعور كبير للهضم الميكروبي)
    </text>

    {/* Stylized Stomach & Giant Cecum */}
    <ellipse cx="590" cy="128" rx="70" ry="38" className="fill-violet-50 dark:fill-violet-950/60" stroke="#6D28D9" strokeWidth="2.2" />
    <text x="590" y="125" textAnchor="middle" className="fill-[#6D28D9] dark:fill-violet-200" fontSize="14" fontWeight="800">معدة وحيدة</text>
    <text x="590" y="143" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="11">هضم إنزيمي</text>

    <path d="M 520 128 Q 460 128 430 165" fill="none" stroke="#059669" strokeWidth="3" />
    <rect x="330" y="150" width="120" height="44" rx="10" className="fill-emerald-50 dark:fill-emerald-950/60" stroke="#059669" strokeWidth="2" />
    <text x="390" y="177" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="13" fontWeight="700">الأمعاء الدقيقة</text>

    {/* Giant Cecum & Appendix */}
    <path d="M 330 172 Q 250 180 185 135" fill="none" stroke="#881337" strokeWidth="3" />
    <ellipse cx="150" cy="120" rx="95" ry="44" className="fill-rose-50 dark:fill-rose-950/60" stroke="#881337" strokeWidth="2.5" />
    <text x="150" y="114" textAnchor="middle" fill="#881337" className="dark:fill-rose-200" fontSize="14.5" fontWeight="800">الأعور الكبير</text>
    <text x="150" y="134" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="11">غني بالميكروفلورا لهضم الألياف</text>

    {/* Bottom Notes */}
    {[
      { x: 525, title: 'الفم والأسنان', desc: 'يوجد أسنان لقضم العلف، يليها البلعوم والمريء والطحال' },
      { x: 275, title: 'الملحقات والزائدة', desc: 'الكبد والمرارة والبنكرياس والاثني عشر والزائدة الدودية' },
      { x: 25, title: 'القولون والمستقيم', desc: 'القولون المفصص والصاعد والمستقيم وفتحة الشرج' },
    ].map((c) => (
      <g key={c.title}>
        <rect x={c.x} y="205" width="210" height="46" rx="10" className="fill-slate-50 dark:fill-[#221D35]" stroke="#CBD5E1" strokeWidth="1.2" />
        <text x={c.x + 196} y="224" textAnchor="end" className="fill-slate-900 dark:fill-white" fontSize="12" fontWeight="800">{c.title}</text>
        <text x={c.x + 196} y="241" textAnchor="end" className="fill-slate-500 dark:fill-slate-300" fontSize="10.2">{c.desc}</text>
      </g>
    ))}
  </svg>
);

const RevAnimalRuminantSVG: React.FC = () => (
  <svg viewBox="0 0 760 270" className="w-full h-auto" role="img" aria-label="المعدة المركبة في المجترات">
    <rect x="6" y="6" width="748" height="258" rx="16" className="fill-white dark:fill-[#1A1628]" stroke="#A7F3D0" strokeWidth="1.5" />
    <text x="380" y="34" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="15" fontWeight="800">
      المعدة المركبة في المجترات (الأبقار · الجاموس · الأغنام · الماعز · الجمال) — 4 غرف
    </text>

    {[
      { name: '١. الكرش (Rumen)', desc: 'أكبر الغرف · هضم ميكروبي للسليلوز وإنتاج VFAs وفيتامين B, K', x: 555, w: 170, c: '#059669' },
      { name: '٢. الشبكية (Reticulum)', desc: 'تنظيم مرور الغذاء واستعادة البلعة للاجترار', x: 375, w: 162, c: '#6D28D9' },
      { name: '٣. الورقية (Omasum)', desc: 'امتصاص الماء والأملاح وتقليل حجم الحبيبات', x: 205, w: 152, c: '#881337' },
      { name: '٤. الأنفحة (Abomasum)', desc: 'المعدة الحقيقية · تفرز الإنزيمات وحمض الهيدروكلوريك', x: 28, w: 158, c: '#BE123C' },
    ].map((r, i) => (
      <g key={r.name}>
        {i < 3 && <line x1={r.x} y1="126" x2={r.x - 18} y2="126" stroke="#64748B" strokeWidth="2.5" />}
        <rect x={r.x} y="66" width={r.w} height="120" rx="14" className="fill-slate-50 dark:fill-[#221D35]" stroke={r.c} strokeWidth="2.2" />
        <text x={r.x + r.w / 2} y="102" textAnchor="middle" fill={r.c} fontSize="13.5" fontWeight="800">{r.name}</text>
        <text x={r.x + r.w / 2} y="132" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="10.5">{r.desc.slice(0, 32)}</text>
        <text x={r.x + r.w / 2} y="150" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="10.5">{r.desc.slice(32)}</text>
      </g>
    ))}

    <rect x="40" y="206" width="680" height="40" rx="10" className="fill-emerald-50/90 dark:fill-emerald-950/40" stroke="#10B981" strokeWidth="1.2" />
    <text x="380" y="230" textAnchor="middle" className="fill-[#059669] dark:fill-emerald-300" fontSize="12.5" fontWeight="700">
      خلاصة مهمة: المجتر يحوّل البروتين غير الحقيقي (NPN كاليوريا) إلى بروتين حقيقي ويهدرج الدهون ويعتمد على VFAs للطاقة
    </text>
  </svg>
);

const RevAnimalEmbryoSVG: React.FC = () => (
  <svg viewBox="0 0 760 270" className="w-full h-auto" role="img" aria-label="الأغشية الجنينية الأربع في الثدييات">
    <rect x="6" y="6" width="748" height="258" rx="16" className="fill-white dark:fill-[#1A1628]" stroke="#DDD6FE" strokeWidth="1.5" />
    <text x="380" y="32" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="15" fontWeight="800">
      الأغشية الجنينية الأربع في جنين الثدييات (الترتيب من الداخل للخارج وبالعكس)
    </text>

    {/* Concentric ellipses on right */}
    <ellipse cx="535" cy="148" rx="175" ry="92" className="fill-rose-50/80 dark:fill-rose-950/30" stroke="#881337" strokeWidth="2.5" strokeDasharray="6 3" />
    <ellipse cx="535" cy="148" rx="135" ry="70" className="fill-violet-50/80 dark:fill-violet-950/40" stroke="#6D28D9" strokeWidth="2" />
    <ellipse cx="535" cy="148" rx="92" ry="48" className="fill-emerald-50/90 dark:fill-emerald-950/50" stroke="#059669" strokeWidth="2" />
    <circle cx="515" cy="148" r="24" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
    <circle cx="555" cy="148" r="20" fill="#8B5CF6" />
    <text x="555" y="152" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">الجنين</text>

    {[
      { y: 54, c: '#D97706', t: '١. كيس الصفار (الداخلي)', d: 'أول غشاء من الداخل، يغذي الجنين في البداية' },
      { y: 106, c: '#059669', t: '٢. الأمنيون (الرهلي)', d: 'يحيط بالجنين مباشرة ويحميه من الصدمات بسائل' },
      { y: 158, c: '#6D28D9', t: '٣. الألانتويز (السقائي)', d: 'يتجمع فيه البول ويساعد في تكوين المشيمة' },
      { y: 210, c: '#881337', t: '٤. الكوريون (الخارجي)', d: 'الغشاء الخارجي ويحمل الفلقات المشيمية للالتصاق بالرحم' },
    ].map((l) => (
      <g key={l.t}>
        <rect x="24" y={l.y} width="318" height="44" rx="10" className="fill-slate-50 dark:fill-[#221D35]" stroke={l.c} strokeWidth="1.6" />
        <text x="328" y={l.y + 19} textAnchor="end" fill={l.c} fontSize="12.5" fontWeight="800">{l.t}</text>
        <text x="328" y={l.y + 36} textAnchor="end" className="fill-slate-600 dark:fill-slate-300" fontSize="10.8">{l.d}</text>
      </g>
    ))}
  </svg>
);

const RevAnimalUdderSVG: React.FC = () => (
  <svg viewBox="0 0 760 275" className="w-full h-auto" role="img" aria-label="الجهاز القنوي والمدعم للضرع">
    <rect x="6" y="6" width="748" height="263" rx="16" className="fill-white dark:fill-[#1A1628]" stroke="#FBCFE8" strokeWidth="1.5" />
    <text x="380" y="34" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="15" fontWeight="800">
      تركيب الجهاز القنوي والمدعم للضرع وإدرار اللبن
    </text>

    {/* Udder cross section on right */}
    <path d="M 465 72 Q 560 55 660 72 L 645 190 Q 560 218 480 190 Z" className="fill-rose-50 dark:fill-rose-950/30" stroke="#881337" strokeWidth="2.2" />
    {/* Median suspensory ligament */}
    <line x1="562" y1="62" x2="562" y2="198" stroke="#6D28D9" strokeWidth="4" />
    {/* Alveoli cluster + Duct + Gland Cistern + Teat */}
    <circle cx="515" cy="105" r="18" fill="#D1FAE5" stroke="#059669" strokeWidth="1.8" />
    <circle cx="610" cy="105" r="18" fill="#D1FAE5" stroke="#059669" strokeWidth="1.8" />
    <path d="M 515 123 L 515 170" stroke="#059669" strokeWidth="3" />
    <path d="M 610 123 L 610 170" stroke="#059669" strokeWidth="3" />
    <ellipse cx="515" cy="176" rx="14" ry="18" fill="#DDD6FE" stroke="#6D28D9" strokeWidth="1.8" />
    <ellipse cx="610" cy="176" rx="14" ry="18" fill="#DDD6FE" stroke="#6D28D9" strokeWidth="1.8" />
    <rect x="508" y="194" width="14" height="44" rx="6" fill="#F9A8D4" stroke="#881337" strokeWidth="1.6" />
    <rect x="603" y="194" width="14" height="44" rx="6" fill="#F9A8D4" stroke="#881337" strokeWidth="1.6" />

    {[
      { y: 58, c: '#6D28D9', t: 'الجهاز المدعم للضرع', d: 'رباط وسطي معلق (مرن) + أربطة جانبية + الجلد' },
      { y: 112, c: '#059669', t: 'النسيج الغدي (الفصوص والحويصلات)', d: 'المسؤول عن بناء اللبن بتحفيز هرمون البرولاكتين' },
      { y: 166, c: '#881337', t: 'قناة الحويصلة ← قناة مجمعة ← خزان الغدة', d: 'يتجمع فيها اللبن ثم ينزل لخزان الحلمة بفعل الأوكسي توسين' },
      { y: 218, c: '#BE123C', t: 'قناة الحلمة وصمام الفتحة', d: 'يتم تفريغ الضرع كاملاً خلال 8–10 دقائق بعد التحنين' },
    ].map((c) => (
      <g key={c.t}>
        <rect x="24" y={c.y} width="415" height="44" rx="10" className="fill-slate-50 dark:fill-[#221D35]" stroke={c.c} strokeWidth="1.6" />
        <text x="424" y={c.y + 19} textAnchor="end" fill={c.c} fontSize="12.5" fontWeight="800">{c.t}</text>
        <text x="424" y={c.y + 36} textAnchor="end" className="fill-slate-600 dark:fill-slate-300" fontSize="10.8">{c.d}</text>
      </g>
    ))}
  </svg>
);

/* Crop Production Diagrams (5) */
const RevCropCottonFlowerSVG: React.FC = () => (
  <svg viewBox="0 0 760 275" className="w-full h-auto" role="img" aria-label="زهرة القطن ونظام التزهير">
    <rect x="6" y="6" width="748" height="263" rx="16" className="fill-white dark:fill-[#1A1628]" stroke="#A7F3D0" strokeWidth="1.5" />
    <text x="380" y="34" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="15" fontWeight="800">
      تركيب زهرة القطن (خنثى منتظمة خماسية سفلية) ونظام التزهير الأفقي والرأسي
    </text>

    {/* Flower schematic on right */}
    <circle cx="575" cy="145" r="70" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
    <ellipse cx="575" cy="175" rx="22" ry="26" fill="#10B981" stroke="#059669" strokeWidth="2" />
    <line x1="575" y1="149" x2="575" y2="92" stroke="#059669" strokeWidth="4" />
    <circle cx="575" cy="86" r="8" fill="#6D28D9" />
    {[-36, -20, 20, 36].map((dx, i) => (
      <g key={i}>
        <line x1="575" y1="145" x2={575 + dx} y2="112" stroke="#881337" strokeWidth="2" />
        <circle cx={575 + dx} cy="110" r="5" fill="#F59E0B" stroke="#881337" strokeWidth="1" />
      </g>
    ))}
    <text x="575" y="236" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200" fontSize="12" fontWeight="700">
      المبيض · القلم · الميسم · الطلع · 5 بتلات منفصلة
    </text>

    {/* Flowering Schedule Box on left */}
    <rect x="26" y="58" width="415" height="90" rx="12" className="fill-emerald-50/90 dark:fill-emerald-950/40" stroke="#059669" strokeWidth="1.8" />
    <text x="424" y="84" textAnchor="end" fill="#059669" className="dark:fill-emerald-300" fontSize="13.5" fontWeight="800">
      نظام التزهير في القطن (حساب المواعيد)
    </text>
    <text x="424" y="108" textAnchor="end" className="fill-slate-700 dark:fill-slate-200" fontSize="12">
      • أفقي (على نفس الفرع الثمري): تفتح زهرتين متتاليتين يستغرق 6 أيام.
    </text>
    <text x="424" y="130" textAnchor="end" className="fill-slate-700 dark:fill-slate-200" fontSize="12">
      • رأسي (بين فرعين متتاليين): تفتح زهرتين متتاليتين يستغرق 3 أيام.
    </text>

    <rect x="26" y="162" width="415" height="82" rx="12" className="fill-violet-50/90 dark:fill-violet-950/40" stroke="#6D28D9" strokeWidth="1.8" />
    <text x="424" y="188" textAnchor="end" fill="#6D28D9" className="dark:fill-violet-300" fontSize="13.5" fontWeight="800">
      مثال تطبيقي (بداية التزهير 6/1):
    </text>
    <text x="424" y="212" textAnchor="end" className="fill-slate-700 dark:fill-slate-200" fontSize="12">
      الزهرة الثانية على نفس الفرع ← 6/7  |  الزهرة الأولى على الفرع الثاني ← 6/4
    </text>
    <text x="424" y="232" textAnchor="end" className="fill-slate-500 dark:fill-slate-400" fontSize="11">
      الكأس: وحدة السبلات | التلقيح: ذاتي (أو خلطي عند قصر المتك)
    </text>
  </svg>
);

const RevCropCottonPartsSVG: React.FC = () => (
  <svg viewBox="0 0 760 275" className="w-full h-auto" role="img" aria-label="ورقة وجذر وساق القطن">
    <rect x="6" y="6" width="748" height="263" rx="16" className="fill-white dark:fill-[#1A1628]" stroke="#A7F3D0" strokeWidth="1.5" />
    <text x="380" y="34" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="15" fontWeight="800">
      أعضاء نبات القطن: الورقة الراحية · مناطق الجذر (أ، ب، ج) · مناطق الساق الأربع
    </text>

    {/* Column 1: Stem 4 zones */}
    <rect x="515" y="54" width="218" height="200" rx="12" className="fill-slate-50 dark:fill-[#221D35]" stroke="#6D28D9" strokeWidth="1.6" />
    <text x="624" y="78" textAnchor="middle" fill="#6D28D9" className="dark:fill-violet-300" fontSize="13.5" fontWeight="800">مناطق الساق (من أسفل لأعلى)</text>
    {[
      { label: '٤. المنطقة المختلطة (براعم طرفي وجانبي)', c: '#BE123C', y: 92 },
      { label: '٣. المنطقة الثمرية (العقد 14–17)', c: '#881337', y: 130 },
      { label: '٢. المنطقة الخضرية (العقد 5–13)', c: '#059669', y: 168 },
      { label: '١. المنطقة العارية (العقد 1–4)', c: '#64748B', y: 206 },
    ].map((z) => (
      <g key={z.label}>
        <rect x="530" y={z.y} width="188" height="30" rx="6" fill={z.c} />
        <text x="624" y={z.y + 19} textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="700">{z.label}</text>
      </g>
    ))}

    {/* Column 2: Root Zones */}
    <rect x="270" y="54" width="225" height="200" rx="12" className="fill-slate-50 dark:fill-[#221D35]" stroke="#881337" strokeWidth="1.6" />
    <text x="382" y="78" textAnchor="middle" fill="#881337" className="dark:fill-rose-300" fontSize="13.5" fontWeight="800">مناطق الجذر الوتدي</text>
    <text x="480" y="112" textAnchor="end" className="fill-slate-700 dark:fill-slate-200" fontSize="11.5" fontWeight="700">• المنطقة (أ):</text>
    <text x="480" y="130" textAnchor="end" className="fill-slate-600 dark:fill-slate-300" fontSize="11">تخرج منها الجذور الجانبية في 4 صفوف</text>
    <text x="480" y="160" textAnchor="end" className="fill-slate-700 dark:fill-slate-200" fontSize="11.5" fontWeight="700">• المنطقة (ب):</text>
    <text x="480" y="178" textAnchor="end" className="fill-slate-600 dark:fill-slate-300" fontSize="11">وسطية تتفرع فيها الجذور</text>
    <text x="480" y="208" textAnchor="end" className="fill-slate-700 dark:fill-slate-200" fontSize="11.5" fontWeight="700">• المنطقة (ج):</text>
    <text x="480" y="226" textAnchor="end" className="fill-slate-600 dark:fill-slate-300" fontSize="11">منطقة الشعيرات الجذرية للامتصاص</text>

    {/* Column 3: Leaf */}
    <rect x="26" y="54" width="225" height="200" rx="12" className="fill-emerald-50/80 dark:fill-emerald-950/40" stroke="#059669" strokeWidth="1.6" />
    <text x="138" y="78" textAnchor="middle" fill="#059669" className="dark:fill-emerald-300" fontSize="13.5" fontWeight="800">ورقة القطن</text>
    <polygon points="138,96 158,136 202,126 168,162 184,198 138,176 92,198 108,162 74,126 118,136" fill="#10B981" fillOpacity="0.25" stroke="#059669" strokeWidth="2" />
    <text x="138" y="224" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200" fontSize="11.5" fontWeight="700">راحية معنقة (3–5 فصوص)</text>
    <text x="138" y="242" textAnchor="middle" className="fill-slate-500 dark:fill-slate-300" fontSize="10.8">تترتب حلزونياً بنظام 3/8</text>
  </svg>
);

const RevCropFlaxSVG: React.FC = () => (
  <svg viewBox="0 0 760 260" className="w-full h-auto" role="img" aria-label="أشكال ساق الكتان الثلاثة وزهرته">
    <rect x="6" y="6" width="748" height="248" rx="16" className="fill-white dark:fill-[#1A1628]" stroke="#DDD6FE" strokeWidth="1.5" />
    <text x="380" y="34" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="15" fontWeight="800">
      أشكال الساق الثلاثة في الكتان + الورقة (2/5) + الزهرة الخماسية (5 كرابل)
    </text>

    {/* Stem 1: Seed flax (basal branching) */}
    <g transform="translate(610, 62)">
      <line x1="0" y1="130" x2="0" y2="30" stroke="#059669" strokeWidth="4" />
      <path d="M 0 112 L -30 62 M 0 112 L 30 62 M 0 90 L -22 45 M 0 90 L 22 45" stroke="#10B981" strokeWidth="2.5" />
      <text x="0" y="156" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="12.5" fontWeight="800">١. كتان البذور</text>
      <text x="0" y="174" textAnchor="middle" className="fill-slate-500 dark:fill-slate-300" fontSize="11">تفريع قاعدي قريب من التربة</text>
    </g>

    {/* Stem 2: Fiber flax (apical branching) */}
    <g transform="translate(430, 62)">
      <line x1="0" y1="130" x2="0" y2="25" stroke="#6D28D9" strokeWidth="4" />
      <path d="M 0 42 L -22 18 M 0 42 L 22 18 M 0 28 L -14 10 M 0 28 L 14 10" stroke="#8B5CF6" strokeWidth="2.5" />
      <text x="0" y="156" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="12.5" fontWeight="800">٢. كتان الألياف</text>
      <text x="0" y="174" textAnchor="middle" className="fill-slate-500 dark:fill-slate-300" fontSize="11">تفريع قمي في الأعلى فقط</text>
    </g>

    {/* Stem 3: Dual purpose */}
    <g transform="translate(255, 62)">
      <line x1="0" y1="130" x2="0" y2="25" stroke="#881337" strokeWidth="4" />
      <path d="M 0 96 L -24 50 M 0 50 L 24 20 M 0 40 L -18 16" stroke="#BE123C" strokeWidth="2.5" />
      <text x="0" y="156" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="12.5" fontWeight="800">٣. كتان ثنائي الغرض</text>
      <text x="0" y="174" textAnchor="middle" className="fill-slate-500 dark:fill-slate-300" fontSize="11">متوسط التفريع القاعدي والقمي</text>
    </g>

    {/* Flower & Leaf Summary */}
    <rect x="24" y="64" width="165" height="162" rx="12" className="fill-violet-50 dark:fill-violet-950/40" stroke="#6D28D9" strokeWidth="1.5" />
    <text x="106" y="92" textAnchor="middle" fill="#6D28D9" className="dark:fill-violet-200" fontSize="13" fontWeight="800">الزهرة والورقة</text>
    <text x="106" y="118" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200" fontSize="11.5">• زهرة خنثى خماسية</text>
    <text x="106" y="138" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200" fontSize="11.5">• المتاع: 5 كرابل</text>
    <text x="106" y="158" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200" fontSize="11.5">• الكأس: 5 سبلات</text>
    <text x="106" y="178" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200" fontSize="11.5">• القنابات: لا يوجد</text>
    <text x="106" y="204" textAnchor="middle" className="fill-[#059669] dark:fill-emerald-300" fontSize="11.5" fontWeight="700">الورقة: نظام 2/5</text>
  </svg>
);

const RevCropWheatRiceSVG: React.FC = () => (
  <svg viewBox="0 0 760 275" className="w-full h-auto" role="img" aria-label="القمح والأرز: الزهرة والجذر والورقة">
    <rect x="6" y="6" width="748" height="263" rx="16" className="fill-white dark:fill-[#1A1628]" stroke="#A7F3D0" strokeWidth="1.5" />
    <text x="380" y="34" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="15" fontWeight="800">
      تشريح القمح والأرز (الزهرة · الجذر الجنيني والعرضي · أجزاء الورقة)
    </text>

    {[
      {
        title: '١. زهرة القمح مقابل الأرز',
        c: '#6D28D9',
        x: 512,
        lines: ['القمح: 3 أسدية + عصافة داخلية', 'وخارجية + قنبعة + فليسة + ميسم ريشي', 'الأرز: 6 أسدية (العصافة الخارجية', 'أكبر من الداخلية) + سفا أحياناً'],
      },
      {
        title: '٢. الجذور الجنينية ومنطقة التاج',
        c: '#881337',
        x: 268,
        lines: ['القمح: 5–6 جذور جنينية للإنبات', 'الأرز والذرة: 1–3 جذور جنينية', 'التاج: أسفل التربة 3–4 عقد تعطي', 'جذوراً عرضية ليفية وأشطاء'],
      },
      {
        title: '٣. أجزاء ورقة القمح والأرز',
        c: '#059669',
        x: 24,
        lines: ['النصل: يقوم بالبناء الضوئي (أضيق بالأرز)', 'الليسين: غشاء يحمي من الماء والأتربة', 'الغمد: يحيط بالساق ويحميها', 'زوج الأذنات: لإحكام الإغلاق (غائب بالذرة)'],
      },
    ].map((box) => (
      <g key={box.title}>
        <rect x={box.x} y="56" width="224" height="196" rx="12" className="fill-slate-50 dark:fill-[#221D35]" stroke={box.c} strokeWidth="1.8" />
        <text x={box.x + 112} y="84" textAnchor="middle" fill={box.c} fontSize="13.5" fontWeight="800">{box.title}</text>
        <line x1={box.x + 16} y1="96" x2={box.x + 208} y2="96" stroke="#CBD5E1" strokeWidth="1" />
        {box.lines.map((ln, idx) => (
          <text key={idx} x={box.x + 210} y={124 + idx * 30} textAnchor="end" className="fill-slate-700 dark:fill-slate-200" fontSize="11.2">
            {ln}
          </text>
        ))}
      </g>
    ))}
  </svg>
);

const RevCropMaizeBerseemSVG: React.FC = () => (
  <svg viewBox="0 0 760 275" className="w-full h-auto" role="img" aria-label="نورات الذرة وأشكال سيقان البرسيم">
    <rect x="6" y="6" width="748" height="263" rx="16" className="fill-white dark:fill-[#1A1628]" stroke="#DDD6FE" strokeWidth="1.5" />
    <text x="380" y="34" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="15" fontWeight="800">
      نورات الذرة الشامية (أحادي المسكن) وأشكال سيقان أصناف البرسيم المصري
    </text>

    {/* Maize Section */}
    <rect x="400" y="54" width="330" height="198" rx="12" className="fill-emerald-50/70 dark:fill-emerald-950/30" stroke="#059669" strokeWidth="1.8" />
    <text x="565" y="80" textAnchor="middle" fill="#059669" className="dark:fill-emerald-300" fontSize="13.5" fontWeight="800">
      الذرة الشامية (نورة مذكرة طرفية + مؤنثة جانبية)
    </text>
    <text x="712" y="112" textAnchor="end" className="fill-slate-700 dark:fill-slate-200" fontSize="11.5" fontWeight="700">
      • النورة المذكرة (الشوشة):
    </text>
    <text x="712" y="132" textAnchor="end" className="fill-slate-600 dark:fill-slate-300" fontSize="11">
      تتكون من: أتب + عصافة + فليسين + 3 أسدية + مبيض أثري.
    </text>
    <text x="712" y="164" textAnchor="end" className="fill-slate-700 dark:fill-slate-200" fontSize="11.5" fontWeight="700">
      • النورة المؤنثة (الكوز):
    </text>
    <text x="712" y="184" textAnchor="end" className="fill-slate-600 dark:fill-slate-300" fontSize="11">
      كوز + أغلفة + حرير (المياسم) + قوالحة + أتب + عصافة + مبيض قصير.
    </text>
    <text x="712" y="218" textAnchor="end" fill="#881337" className="dark:fill-rose-300" fontSize="11" fontWeight="700">
      • عدد صفوف الكوز زوجي دائماً لأن كل زوج سنيبلات يعطي حبتين.
    </text>

    {/* Berseem Varieties Section */}
    <rect x="28" y="54" width="352" height="198" rx="12" className="fill-violet-50/80 dark:fill-violet-950/30" stroke="#6D28D9" strokeWidth="1.8" />
    <text x="204" y="80" textAnchor="middle" fill="#6D28D9" className="dark:fill-violet-300" fontSize="13.5" fontWeight="800">
      أشكال الساق والتفريع في أصناف البرسيم المصري
    </text>
    {[
      { name: '١. المسقاوي والخضراوي', desc: 'تفريع قاعدي من أسفل (منطقة الكرسي) · 4–7 حشات', y: 108 },
      { name: '٢. الفحل', desc: 'تفريع قمي (علوي) على الساق · يعطي حشة واحدة فقط', y: 154 },
      { name: '٣. الصعيدي', desc: 'سيقان مفترشة ضعيفة · تفريع قمي-قاعدي · يتحمل الجفاف مرتين', y: 200 },
    ].map((v) => (
      <g key={v.name}>
        <text x="364" y={v.y} textAnchor="end" className="fill-slate-900 dark:fill-white" fontSize="12" fontWeight="800">{v.name}</text>
        <text x="364" y={v.y + 18} textAnchor="end" className="fill-slate-600 dark:fill-slate-300" fontSize="10.8">{v.desc}</text>
      </g>
    ))}
  </svg>
);

/* Fruit Production Diagrams (3) */
const RevFruitCitrusSVG: React.FC = () => (
  <svg viewBox="0 0 760 250" className="w-full h-auto" role="img" aria-label="ثمرة الموالح Exocarp Mesocarp Endocarp">
    <rect x="6" y="6" width="748" height="238" rx="16" className="fill-white dark:fill-[#1A1628]" stroke="#FDE68A" strokeWidth="1.5" />
    <text x="380" y="30" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="14.5" fontWeight="800">
      تركيب ثمرة الموالح العنبية الخاصة (Hesperidium)
    </text>
    <circle cx="575" cy="134" r="82" fill="#F97316" />
    <circle cx="575" cy="134" r="70" fill="#FEF3C7" />
    <circle cx="575" cy="134" r="58" fill="#FDBA74" />
    {Array.from({ length: 10 }).map((_, i) => {
      const a = (i * 36 * Math.PI) / 180;
      return <line key={i} x1="575" y1="134" x2={575 + Math.cos(a) * 58} y2={134 + Math.sin(a) * 58} stroke="#FFFBEB" strokeWidth="2.5" />;
    })}
    <circle cx="575" cy="134" r="9" fill="#FFFBEB" />

    {[
      { y: 50, c: '#EA580C', t: 'Exocarp (الفلافيدو)', d: 'الجزء الخارجي الملون من القشرة وبه الغدد الزيتية' },
      { y: 108, c: '#6D28D9', t: 'Mesocarp (الألبيدو)', d: 'الطبقة البيضاء ذات النسيج الإسفنجي أسفل القشرة' },
      { y: 166, c: '#059669', t: 'Endocarp (الكرابل والفصوص)', d: 'تحتوي على الأكياس العصيرية والبذور (8–15 كربلة في Citrus)' },
    ].map((l) => (
      <g key={l.t}>
        <rect x="26" y={l.y} width="415" height="48" rx="10" className="fill-slate-50 dark:fill-[#221D35]" stroke={l.c} strokeWidth="1.6" />
        <text x="426" y={l.y + 20} textAnchor="end" fill={l.c} fontSize="13" fontWeight="800">{l.t}</text>
        <text x="426" y={l.y + 38} textAnchor="end" className="fill-slate-600 dark:fill-slate-300" fontSize="11">{l.d}</text>
      </g>
    ))}
  </svg>
);

const RevFruitMangoSVG: React.FC = () => (
  <svg viewBox="0 0 760 250" className="w-full h-auto" role="img" aria-label="ثمرة المانجو الحسلية">
    <rect x="6" y="6" width="748" height="238" rx="16" className="fill-white dark:fill-[#1A1628]" stroke="#FDE68A" strokeWidth="1.5" />
    <text x="380" y="30" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="14.5" fontWeight="800">
      تركيب ثمرة المانجو الحسلية (Drupe) — ثلاث طبقات واضحة
    </text>
    {/* Stylized Mango cross-section */}
    <ellipse cx="575" cy="134" rx="92" ry="68" fill="#F59E0B" />
    <ellipse cx="575" cy="134" rx="80" ry="56" fill="#FDE68A" />
    <ellipse cx="575" cy="134" rx="44" ry="26" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
    <text x="575" y="138" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">البذرة (النواة)</text>

    {[
      { y: 50, c: '#D97706', t: '١. Exo carp (القشرة الخارجية)', d: 'الطبقة الخارجية الملونة أو الخضراء حسب الصنف' },
      { y: 108, c: '#059669', t: '٢. Meso carp (اللب اللحمي الطري)', d: 'الطبقة الوسطى اللحمية المأكولة الغنية بالسكريات' },
      { y: 166, c: '#881337', t: '٣. Endo carp (الطبقة الداخلية المتخشبة)', d: 'غلاف حجري متخشب يحيط بالجنين الوحيد أو متعدد الأجنة' },
    ].map((l) => (
      <g key={l.t}>
        <rect x="26" y={l.y} width="415" height="48" rx="10" className="fill-slate-50 dark:fill-[#221D35]" stroke={l.c} strokeWidth="1.6" />
        <text x="426" y={l.y + 20} textAnchor="end" fill={l.c} fontSize="13" fontWeight="800">{l.t}</text>
        <text x="426" y={l.y + 38} textAnchor="end" className="fill-slate-600 dark:fill-slate-300" fontSize="11">{l.d}</text>
      </g>
    ))}
  </svg>
);

const RevFruitPalmStagesSVG: React.FC = () => (
  <svg viewBox="0 0 760 245" className="w-full h-auto" role="img" aria-label="مراحل ثمرة البلح الخمس">
    <rect x="6" y="6" width="748" height="233" rx="16" className="fill-white dark:fill-[#1A1628]" stroke="#DDD6FE" strokeWidth="1.5" />
    <text x="380" y="34" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="15" fontWeight="800">
      مراحل نمو وتطور ثمرة البلح الخمس (من العقد إلى التمر)
    </text>
    {[
      { n: '١. الحبابوك', d1: 'كحبة الحمص · كريمي', d2: 'غير صالحة للأكل', bg: '#E2E8F0', fg: '#1E293B' },
      { n: '٢. الكمري', d1: '3–5 أسابيع · أخضر', d2: 'نمو وتكون الكلوروفيل', bg: '#10B981', fg: '#FFFFFF' },
      { n: '٣. الخلال', d1: '~5 أسابيع · أصفر/أحمر', d2: 'زغلول وسماني (تؤكل)', bg: '#F59E0B', fg: '#FFFFFF' },
      { n: '٤. الرطب', d1: '2–4 أسابيع · بني', d2: 'ماء 25–30% (سيوي)', bg: '#881337', fg: '#FFFFFF' },
      { n: '٥. التمر', d1: 'بني غامق · للتخزين', d2: 'رطوبة <10% وسكر 70%', bg: '#6D28D9', fg: '#FFFFFF' },
    ].map((s, i) => {
      const x = 602 - i * 142;
      return (
        <g key={s.n}>
          {i < 4 && <line x1={x} y1="104" x2={x - 16} y2="104" stroke="#8B5CF6" strokeWidth="2.5" />}
          <rect x={x} y="62" width="126" height="84" rx="12" fill={s.bg} />
          <text x={x + 63} y="92" textAnchor="middle" fill={s.fg} fontSize="14" fontWeight="800">{s.n}</text>
          <text x={x + 63} y="114" textAnchor="middle" fill={s.fg} fontSize="10.5">{s.d1}</text>
          <text x={x + 63} y="132" textAnchor="middle" fill={s.fg} fontSize="10.2">{s.d2}</text>
        </g>
      );
    })}
    <rect x="34" y="168" width="692" height="50" rx="10" className="fill-violet-50 dark:fill-violet-950/40" stroke="#8B5CF6" strokeWidth="1.2" />
    <text x="380" y="190" textAnchor="middle" className="fill-[#6D28D9] dark:fill-violet-200" fontSize="12.5" fontWeight="800">
      مناطق النمو النشط في النخلة: ١. الفسيلة (عند التربة) · ٢. الطاعون (على الجذع) · ٣. الجمارة (بالقمة) · ٤. النورات (بإبط الأوراق)
    </text>
    <text x="380" y="209" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="11.2">
      ملاحظة: الثمار التي فشلت في التلقيح تسمى «الشيص»، وأفضل نسبة ورقية = ضعف السباطات (8 ورقات لـ 4 سباطات)
    </text>
  </svg>
);

export function renderRevisionDiagram(diagramType: DiagramType): React.ReactNode {
  switch (diagramType) {
    case 'rev-prog-binary':
      return <RevProgBinarySVG />;
    case 'rev-prog-csharp':
      return <RevProgCSharpSVG />;
    case 'rev-db-erd-student':
      return <RevDbErdStudentSVG />;
    case 'rev-db-erd-dept':
      return <RevDbErdDeptSVG />;
    case 'rev-db-erd-head':
      return <RevDbErdHeadSVG />;
    case 'rev-db-erd-citizen':
      return <RevDbErdCitizenSVG />;
    case 'rev-animal-chicken':
      return <RevAnimalChickenSVG />;
    case 'rev-animal-rabbit':
      return <RevAnimalRabbitSVG />;
    case 'rev-animal-ruminant':
      return <RevAnimalRuminantSVG />;
    case 'rev-animal-embryo':
      return <RevAnimalEmbryoSVG />;
    case 'rev-animal-udder':
      return <RevAnimalUdderSVG />;
    case 'rev-crop-cotton-flower':
      return <RevCropCottonFlowerSVG />;
    case 'rev-crop-cotton-parts':
      return <RevCropCottonPartsSVG />;
    case 'rev-crop-flax':
      return <RevCropFlaxSVG />;
    case 'rev-crop-wheat-rice':
      return <RevCropWheatRiceSVG />;
    case 'rev-crop-maize-berseem':
      return <RevCropMaizeBerseemSVG />;
    case 'rev-fruit-citrus':
      return <RevFruitCitrusSVG />;
    case 'rev-fruit-mango':
      return <RevFruitMangoSVG />;
    case 'rev-fruit-palm-stages':
      return <RevFruitPalmStagesSVG />;
    default:
      return null;
  }
}
