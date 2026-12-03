"use client";
import { ShareResume } from "@/components/custome-ui/ShareResume";
import { Card } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { languageSpeak, technicalSkills } from "@/constants/data";
import { aboutSectionTranslation } from "@/constants/translation";
import useLanguageStore from "@/stores/useLanguageStore";
import React, { useEffect, useRef, useState } from "react";
import {
  FaPhone,
  FaLocationDot,
  FaGithub,
  FaLink,
  FaLinkedin,
} from "react-icons/fa6";
import { IoMdMail, IoMdPrint } from "react-icons/io";
import { useReactToPrint } from "react-to-print";
import TypingAnimation from "@/components/ui/typing-animation";
import MotionDiv from "@/components/custome-ui/MotionDiv";
import { usePDF } from "react-to-pdf";
import { BsFilePdf } from "react-icons/bs";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
const ResumePage = () => {
  const { language } = useLanguageStore();
  const aboutTranslation = aboutSectionTranslation(language);

  const resumeRef = useRef<HTMLDivElement>(null);
  const { toPDF, targetRef } = usePDF({ filename: "cv.pdf" });
  // The site font is set by a class on <body>. The print window has its own
  // <body>, so pass the same class on or the CV prints in a fallback font.
  const [bodyClass, setBodyClass] = useState("");
  useEffect(() => {
    setBodyClass(document.body.className);
  }, []);
  const handlePrint = useReactToPrint({
    content: () => resumeRef.current,
    documentTitle: "Tayeb Hatem - CV",
    bodyClass,
    // Print as one full A4 page: keep the background colors, and force every
    // section visible (sections not yet scrolled into view are still hidden
    // by their entrance animation and would otherwise print blank).
    pageStyle: `
      @page { size: A4; margin: 0; }
      @media print {
        html, body {
          margin: 0;
          background: #fff;
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
        .resume-sheet {
          width: 210mm !important;
          min-width: 0 !important;
          min-height: 296mm !important;
          margin: 0 !important;
        }
        .resume-sheet * {
          opacity: 1 !important;
          transform: none !important;
        }
      }
    `,
  });

  return (
    <div className="my-8 relative w-fit max-w-full mx-auto">
      <div className="absolute rounded-full bg-background top-2 z-10 right-2 p-3 flex flex-row gap-x-4 items-center">
        <ShareResume />

        <button onClick={handlePrint}>
          <IoMdPrint
            size={28}
            className="text-muted-foreground hover:opacity-30"
          />
        </button>
        <button onClick={() => toPDF()} className="hidden">
          <BsFilePdf
            size={28}
            className="text-muted-foreground hover:opacity-30"
          />
        </button>
      </div>
      <Card className="overflow-y-hidden overflow-x-auto" ref={targetRef}>
        {/* A4 sheet (210 x 297mm at 96dpi) so the screen matches the print */}
        <div
          className="resume-sheet grid grid-cols-3 w-[794px] min-h-[1123px] mx-auto"
          ref={resumeRef}
        >
          <div
            className={`bg-primary px-6 py-5 space-y-2 col-span-1 flex flex-col items-center h-full`}
          >
            <MotionDiv>
              <div className="rounded-full overflow-hidden size-32 border-[6px] border-white ">
                <img src="/assets/profile.jpg" className="object-center" />
              </div>
            </MotionDiv>

            <div className="w-full">
              <MotionDiv>
                <div className="space-y-2  w-full">
                  <h1 className="text-lg text-white font-semibold border-b-2 border-white pb-1 uppercase">
                    contact
                  </h1>
                  <div className="flex flex-col gap-y-1.5">
                    <p className="flex flex-row items-center gap-x-2 text-white text-sm">
                      <FaPhone />
                      +213 7 79 67 49 76
                    </p>

                    <p className="flex flex-row items-center gap-x-2 text-white  text-sm">
                      <IoMdMail />
                      tayebhatem98@gmail.com
                    </p>

                    <p className="flex flex-row items-center gap-x-2 text-white  text-sm">
                      <FaLocationDot />

                      {language.id === "en"
                        ? "Tiaret, Algeria"
                        : "Tiaret, Algérie"}
                    </p>

                    <a href="https://www.tayebhatem.site">
                      <p className="flex flex-row items-center gap-x-2 text-white  ">
                        <FaLink />
                        tayebhatem.site
                      </p>
                    </a>

                    <a href="https://www.linkedin.com/in/tayebhatem">
                      <p className="flex flex-row items-center gap-x-2 text-white text-sm  ">
                        <FaLinkedin />
                        linkedin.com/in/tayebhatem
                      </p>
                    </a>

                    <a href="https://github.com/tayebhatem">
                      <p className="flex flex-row items-center gap-x-2 text-white text-sm">
                        <FaGithub />
                        github.com/tayebhatem
                      </p>
                    </a>
                  </div>
                </div>
              </MotionDiv>
            </div>

            <MotionDiv>
              <div className="space-y-2  w-full">
                <h1 className="text-lg text-white font-semibold border-b-2 border-white pb-1 uppercase">
                  {aboutTranslation.educationTitle}
                </h1>
                {aboutTranslation.education.map((item, index) => (
                  <div key={index}>
                    <h1 className="text-sm font-semibold text-white">
                      {item.degree}
                    </h1>
                    <h3 className="text-white text-sm font-medium">
                      {item.years}
                    </h3>
                    <p className="text-white text-sm ">{item.institution}</p>
                  </div>
                ))}
              </div>
            </MotionDiv>

            <MotionDiv>
              <div className="space-y-2 w-full">
                <h1 className="text-xl text-white font-semibold border-b-2 border-white pb-1 uppercase">
                  {aboutTranslation.skillsTitle}
                </h1>
                <div className="space-y-1">
                  {technicalSkills.map((item, index) => (
                    <div
                      className=" flex flex-row items-center gap-x-3"
                      key={index}
                    >
                      <div className="w-1 h-1 bg-white rounded-full "></div>
                      <p className="text-white text-xs flex-1">{item.skills}</p>
                    </div>
                  ))}
                </div>
              </div>
            </MotionDiv>

            <div className="w-full">
              <MotionDiv>
                <div className="space-y-2 w-full rounded-md  ">
                  <h1 className="text-lg text-white font-semibold border-b-2 border-white pb-1 uppercase w-full">
                    {language.id === "en" ? "Languages" : "Langues"}
                  </h1>
                  <div className="space-y-0.5 w-full">
                    {languageSpeak.map((item, index) => (
                      <div
                        className="flex flex-row items-center gap-x-4 w-full"
                        key={index}
                      >
                        <p className="text-white capitalize w-16 shrink-0 text-sm ">
                          {language.id === "en" ? item.name.en : item.name.fr}
                        </p>
                        <div className="flex flex-row gap-x-1.5 w-full ">
                          {item.level === 3 ? (
                            <>
                              <span className="w-2 h-2 rounded-full bg-white"></span>
                              <span className="w-2 h-2 rounded-full bg-white"></span>
                              <span className="w-2 h-2 rounded-full bg-white"></span>
                            </>
                          ) : item.level === 2 ? (
                            <>
                              <span className="w-2 h-2 rounded-full bg-white"></span>
                              <span className="w-2 h-2 rounded-full bg-white"></span>
                              <span className="w-2 h-2 rounded-full border-2 border-white"></span>
                            </>
                          ) : (
                            <>
                              <span className="w-2 h-2 rounded-full bg-white"></span>
                              <span className="w-2 h-2 rounded-full border-2 border-white"></span>
                              <span className="w-2 h-2 rounded-full border-2 border-white"></span>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </MotionDiv>
            </div>
          </div>

          <div className="bg-white w-full col-span-2 flex flex-col gap-y-2  px-4 py-5">
            <MotionDiv>
              <div className="space-y-1 ">
                <TypingAnimation
                  className="text-black/80 text-left text-4xl uppercase font-bold"
                  text=" tayeb hatem"
                />

                <h2 className="text-black/80 text-xl uppercase  ">
                  {aboutTranslation.jobTitle}
                </h2>
                <div className={`border-b-4 border-b-primary w-24`}></div>
              </div>
            </MotionDiv>
            <MotionDiv>
              <div className=" space-y-2 bg-white">
                <h1
                  className={`text-primary text-xl uppercase font-bold  border-b-2 pb-2 border-b-primary`}
                >
                  {language.id === "en" ? "profile" : "profil"}
                </h1>
                <p className="text-muted-foreground  text-sm">
                  {aboutTranslation.profile}
                </p>
              </div>
            </MotionDiv>
            <MotionDiv fill amount={0.1}>
              <div className="flex-1 flex flex-col gap-y-1 bg-white rounded-md ">
                <h1
                  className={`text-primary text-xl uppercase font-bold  border-b-2 pb-2 border-b-primary`}
                >
                  {aboutTranslation.experienceTitle}
                </h1>
                <div className="flex-1 flex flex-col overflow-y-clip">
                  {aboutTranslation.experience.map((item, index) => (
                    <div className="relative flex flex-auto gap-x-4 py-1 " key={index}>
                      <div
                        className={`before:content-[''] before:-left-1 before:top-3.5 before:absolute before:rounded-full before:w-3 before:h-3 before:bg-primary
                                     after:content-[''] after:absolute  after:top-4 after:w-1 after:h-full after:bg-primary`}
                      ></div>
                      <div>
                        <h2 className="font-semibold text-base text-black">
                          {item.title}
                        </h2>
                        <h3 className="font-medium text-sm text-black">
                          {item.years}
                        </h3>
                        <div className="space-y-0.5 pt-1">
                          {item.details.map((detail, detailIndex) => (
                            <div
                              className="flex flex-row gap-x-3 items-start"
                              key={detailIndex}
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground mt-1.5"></span>
                              <p className="text-muted-foreground flex-1 text-[13px] leading-[18px]">
                                {detail}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </MotionDiv>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ResumePage;
