import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const faqSections = [
  {
    id: 1,
    question: "Sidee UC ama adeegyada kale loo iibsadaa?",
    answer: "UC waxa lagu iibsan karaa adigoo isticmaalaya EVC Plus, Zaad, Sahal iwm.",
  },
  {
    id: 2,
    question: "Immisa daqiiqo ayey UC la helayaa kadib bixinta?",
    answer: "UC waxa la helaa isla markiiba kadib bixinta, haddii aysan jirin wax dhibaato ah.",
  },
  {
    id: 3,
    question: "Maxaa dhacay hadda ian bixiyo lacagta balse UC-ga aanan helin?",
    answer: "Haddii aad bixisay lacagta laakiin UC-ga aadan helin, fadlan nala soo xiriir si aan u xallino.",
  },
  {
    id: 4,
    question: "Ma helayaa lacag celin (refund) haddii aan khalad sameeyo?",
    answer: "Haa, haddii lacagta aan la shubin ama khalad dhaco, waxaad heli doontaa lacago celin.",
  },
  {
    id: 5,
    question: "Wadalkan Store ma ku shaqeeyaa 24/7?",
    answer: "Haa, Biriq Store waxay kuu shaqeysaa 24 saacadood maalintii, 7 maalmood todobaadkii.",
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState(1);

  return (
    <div>
      <Header />
      <div className="bg-[#eef2f5] py-10">
        <div className="max-w-xl mx-auto px-4">
          {/* Title */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center py-10">
            <h1 className="text-2xl font-extrabold">Su'aalo Badanaa La Isweydiiyo</h1>
            <p className="text-white/80 text-sm mt-1">Frequently Asked Questions (FAQ)</p>
          </div>

          {/* FAQ Accordion */}
          <div className="p-5 sm:p-7 space-y-4">
            {faqSections.map((section) => {
              const isOpen = openId === section.id;
              const color = isOpen ? "bg-sky-100" : "bg-white";
              return (
                <div
                  key={section.id}
                  className={`rounded-xl overflow-hidden ${color} border border-slate-300`}
                >
                  <button
                    onClick={() => setOpenId(isOpen ? 0 : section.id)}
                    className="w-full flex items-center justify-between gap-3 px-4 py-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <div className="font-bold text-slate-900">{section.question}</div>
                    <div className="text-sm font-bold text-blue-600">
                      {isOpen ? "—" : "+"}
                    </div>
                  </button>

                  {/* Answer */}
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-slate-700">{section.answer}</div>
                  )}
                </div>
              );
            })}

            {/* Contact button */}
            <div className="pt-6 flex flex-col gap-3">
              <p className="text-center text-sm text-slate-700">
                Su'aal kale ma qabaa? <br />
                Have more questions?
              </p>

              <div className="flex justify-center gap-4">
                <button
                  className="bg-blue-600 text-white flex-1 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
                >
                  <a href="https://wa.me/252616010749" target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                </button>
                <button
                  className="bg-indigo-600 text-white flex-1 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
                >
                  <a href="mailto:support@biriq.com" target="_blank" rel="noopener noreferrer">
                    Email
                  </a>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
