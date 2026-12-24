'use client';

import { useId, useState } from 'react';
import Image from 'next/image';

// Placeholder answers: check them against the company's real policies.
const FAQS = [
  {
    question: 'How can I choose the right battery for my needs?',
    answer:
      'Tell us what you want to power, how long you need backup and your system voltage. Our team will suggest a suitable capacity and model.',
  },
  {
    question: 'How can I get a quote?',
    answer:
      'Use the Request a Quote form, email us or call our sales hotline. We will discuss your requirements and send you a detailed quote.',
  },
  {
    question: 'Do you offer support and maintenance services?',
    answer:
      'Yes. Our support team can help with installation, charging, fault finding and warranty claims.',
  },
  {
    question: 'How long does a lithium battery last?',
    answer:
      'It depends on the model, how deeply it is discharged, the charging setup and the temperature. Check the datasheet for the rated cycle life.',
  },
  {
    question: 'What types of lithium batteries do you offer?',
    answer:
      'We offer batteries for solar storage, IPS and UPS backup, e-rickshaws and EVs, industrial equipment and custom requirements.',
  },
  {
    question: 'Can your batteries work with my existing system?',
    answer:
      'In many cases, yes. Share your inverter, charger or vehicle details so we can confirm compatibility first.',
  },
  {
    question: 'Do you provide installation guidance?',
    answer: 'Yes. We provide manuals and can guide you or your technician through the installation.',
  },
  {
    question: 'How do you keep your batteries safe?',
    answer:
      'A battery management system helps protect against overcharging, deep discharge, short circuits and overheating.',
  },
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const id = useId();

  return (
    <section aria-labelledby={`${id}-title`} className="bg-white px-4 py-12 sm:px-6 lg:py-16">
      <h2
        id={`${id}-title`}
        className="mb-10 text-center text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
      >
        Find Your Answers
      </h2>

      <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[2fr_3fr]">
        {/* Outer div is sticky; inner div is the relative parent that "fill" needs */}
        <div className="mx-auto w-full max-w-md lg:sticky lg:top-24">
          <div className="relative aspect-[4/5]">
            <Image
              src="/img/faq-battery.svg"
              alt="Illustration of a lithium battery charged by the sun"
              fill
              unoptimized
              loading="eager"
              className="object-contain object-top"
            />
          </div>
        </div>

        <ul className="space-y-4">
          {FAQS.map((faq, index) => {
            const open = openIndex === index;
            const buttonId = `${id}-question-${index}`;
            const panelId = `${id}-answer-${index}`;

            return (
              <li
                key={faq.question}
                className={`rounded-[20px] border bg-white transition-[box-shadow,border-color] duration-300 ${
                  open
                    ? 'border-neutral-300 shadow-lg shadow-black/10'
                    : 'border-neutral-200 shadow-sm hover:shadow-md'
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? null : index)}
                    className="flex w-full cursor-pointer items-center gap-4 rounded-[20px] px-5 py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-lime-600 sm:gap-5 sm:px-[30px] sm:py-[25px]"
                  >
                    <span aria-hidden className="relative grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-lime-100 text-sm font-semibold">
                      {/* Gradient fades in over the grey badge */}
                      <span
                        className={`absolute inset-0 rounded-[10px] bg-linear-to-tr from-lime-400 to-lime-600 transition-opacity duration-300 ${
                          open ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                      <span className={`relative transition-colors duration-300 ${open ? 'text-slate-900' : 'text-lime-800'}`}>
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </span>

                    <span className="flex-1 text-base font-semibold text-neutral-900 sm:text-lg">
                      {faq.question}
                    </span>

                    {/* Plus that turns into a minus */}
                    <span aria-hidden className="relative h-5 w-5 shrink-0">
                      <span className="absolute left-0 top-1/2 h-px w-5 bg-neutral-600" />
                      <span
                        className={`absolute left-0 top-1/2 h-px w-5 bg-neutral-600 transition-transform duration-300 ${
                          open ? 'rotate-0' : 'rotate-90'
                        }`}
                      />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out motion-reduce:transition-none ${
                    open ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-6 leading-relaxed text-neutral-600 sm:pl-[90px] sm:pr-[60px] sm:pb-[30px]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Faq;
