import { profile } from '../data/portfolio'

const highlights = [
  [
    '01',
    'تطوير متكامل',
    'من بناء الواجهات إلى تصميم الخادم وواجهات API.',
  ],
  [
    '02',
    'حل المشكلات',
    'تحليل الأخطاء واختبار الحلول بدل الاكتفاء بكتابة الكود.',
  ],
  [
    '03',
    'جودة التنفيذ',
    'الاهتمام بتنظيم الكود وبناء تطبيقات قابلة للتطوير.',
  ],
]

const About = () => (
  <section className="section section-shell" id="about">
    <div className="section-heading">
      <span className="section-index">01 / ABOUT</span>

      <h2>
        نبذة <span className="gradient-text">عني</span>
      </h2>

      <p>
        مطور ويب يهتم ببناء حلول عملية وتجارب استخدام واضحة.
      </p>
    </div>

    <div className="about-layout">
      <div className="about-main glass-card">
        <span className="card-overline">
          A LITTLE ABOUT ME
        </span>

        <h3>
          أحب أن أفهم كيف يعمل المنتج،
          <span> من الواجهة إلى قاعدة البيانات.</span>
        </h3>

        <p>{profile.about}</p>
      </div>

      <div className="about-highlights">
        {highlights.map(([number, title, text]) => (
          <article className="highlight-row" key={number}>
            <span className="highlight-number">
              {number}
            </span>

            <div>
              <h4>{title}</h4>
              <p>{text}</p>
            </div>

            <span className="highlight-arrow">↗</span>
          </article>
        ))}
      </div>
    </div>
  </section>
)

export default About  