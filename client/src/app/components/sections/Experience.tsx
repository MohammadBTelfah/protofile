"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock,
  Layers,
  Award,
} from "lucide-react";
import { dictionaries, type Locale } from "../../lib/i18n";

// Text for each entry lives in the i18n dictionary, in the same order.
const experiences = [
  {
    id: 1,
    company: "SDK",
    companyName: "SDK Solutions",
    logo: "/images/sdk-logo.png",
    logoWidth: 950,
    logoHeight: 945,
    icon: "clock",
    theme: "sdk",
  },
  {
    id: 2,
    company: "The Hope International",
    companyName: "The Hope International",
    logo: "/images/hope-logo.png",
    logoWidth: 1124,
    logoHeight: 1124,
    icon: "layers",
    theme: "hope",
  },
];

export default function Experience({ locale }: { locale: Locale }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const t = dictionaries[locale].experience;

  const goToPrevious = () => {
    setActiveIndex((prev) =>
      prev === 0 ? experiences.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setActiveIndex((prev) =>
      prev === experiences.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">
        <h2 className="experience-heading">{t.heading}</h2>

        <div className="experience-slider-wrapper">
          <button
            className="experience-nav experience-nav-left"
            onClick={goToPrevious}
            aria-label={t.previous}
          >
            <ArrowLeft size={30} />
          </button>

          <div className="experience-slider">
            <div
              className="experience-track"
              style={{
                transform: `translateX(-${activeIndex * 100}%)`,
              }}
            >
              {experiences.map((experience, index) => (
                <div className="experience-slide" key={experience.id}>
                  <article
                    className={`experience-card ${experience.theme}`}
                  >
                    {/* الخلفية: الشعار */}
                    <div className="experience-watermark">
                      <Image
                        src={experience.logo}
                        alt=""
                        aria-hidden="true"
                        width={experience.logoWidth}
                        height={experience.logoHeight}
                        sizes="520px"
                      />
                    </div>

                    {/* المحتوى */}
                    <div className="experience-card-content">
                      <div className="experience-company">
                        <Image
                          src={experience.logo}
                          alt={t.logoAlt(experience.companyName)}
                          width={experience.logoWidth}
                          height={experience.logoHeight}
                          sizes="70px"
                          className="experience-logo"
                        />

                        <div className="experience-company-divider" />

                        <span>{experience.companyName}</span>
                      </div>

                      <div className="experience-main">
                        <h3>{t.items[index].title}</h3>

                        <p>{t.items[index].description}</p>
                      </div>

                      <div className="experience-footer">
                        <div className="experience-meta">
                          <CalendarDays size={25} />
                          <span>{t.items[index].date}</span>
                        </div>

                        <div className="experience-meta">
                          {experience.icon === "clock" ? (
                            <Clock size={25} />
                          ) : (
                            <Layers size={25} />
                          )}

                          <span>{t.items[index].detail}</span>
                        </div>

                        <div className="experience-badge">
                          <Award size={23} />
                          <span>{t.items[index].type}</span>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <button
            className="experience-nav experience-nav-right"
            onClick={goToNext}
            aria-label={t.next}
          >
            <ArrowRight size={30} />
          </button>
        </div>

        {/* نقاط التنقل */}
        <div className="experience-dots">
          {experiences.map((experience, index) => (
            <button
              key={experience.id}
              className={`experience-dot ${
                activeIndex === index ? "active" : ""
              }`}
              onClick={() => setActiveIndex(index)}
              aria-label={t.goTo(index + 1)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}