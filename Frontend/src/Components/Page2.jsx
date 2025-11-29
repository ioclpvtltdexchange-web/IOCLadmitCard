import React from 'react';

const instructions = [
    {
        id: 1,
        text: 'The total duration of MCQ Test is 90 mins.'
    },
    {
        id: 2,
        text: 'As a precaution for COVID-19, the candidate must reach centre as indicated against Reporting/Entry time at centre.'
    },
    {
        id: 3,
        text: 'No candidate shall be permitted to enter after the Gate Closing Time.'
    },
    {
        id: 4,
        text: 'No candidate shall be permitted to leave the Examination Room/ Hall before the end of the examination.'
    },
    {
        id: 5,
        text: 'On completion of the examination, please wait for instructions from Invigilator and do not get up from your seat until advised. The candidates will be permitted to move out one at a time only.'
    },
    {
        id: 6,
        text: 'All candidates are required to download and carefully read the Instructions and Advisory for COVID-19 given with the Admit Card and strictly adhere to them.'
    },
    {
        id: 7,
        text: 'The Admit Card is provisional, subject to satisfying the eligibility conditions as given in the Advertisement.'
    },
    {
        id: 8,
        text: 'Candidates are suggested to locate the examination venue, a day in advance so that they do not face any problem on the day of examination. Late comers shall not be allowed under any circumstances.'
    },
    {
        id: 9,
        text: 'If religion/customs require you to wear specific attire, please visit centre early for thorough checking.'
    },
    {
        id: 10,
        text: 'No Candidate would be allowed to enter the Examination Centre without Admit Card and Valid Photo ID Proof.'
    },
    {
        id: 11,
        text: 'Candidates are advised to carry only the following items with them into the examination venue:',
        subItems: [
            'Admit Card along with Self Declaration (Undertaking) downloaded from the website (a clear printout on A4 size paper) duly filled in.',
            'A simple transparent Ball Point Pen',
            'Personal hand sanitizer (50 ml)',
            'Personal transparent water bottle',
            'Proper Face Mask',
            'Hand gloves are not allowed.'
        ]
    },
    {
        id: 12,
        text: 'Before reaching the Centre, the candidates must enter required details in the Undertaking in legible handwriting, put their signature and paste the Photograph at the appropriate place.'
    },
    {
        id: 13,
        text: 'Candidates must carry “Any one of the original and valid Photo Identification Proof issued by the Government - Voter Identification Card, Driving License, PAN Card, Passport or Aadhaar Card with Photo. All other ID/ Photocopies of IDs even if attested/scanned photo of IDs in mobile phone will NOT be considered as valid ID Proof.'
    },
    {
        id: 14,
        text: 'The candidate must bring PwBD certificate issued by the Competent Authority, if claiming relaxation under PwBD category.'
    },
    {
        id: 15,
        text: 'Candidates are NOT allowed to carry any personal belongings including electronic devices, mobile phone and other banned/ prohibited items listed in the Information Bulletin to the Examination Centre. Examination Officials will not be responsible for safe keep of personal belongings and there will be no such facility.'
    },
    {
        id: 16,
        text: 'Shoes/footwear with thick soles and garments with large buttons are NOT permitted.'
    },
    {
        id: 17,
        text: 'No Candidate should adopt any unfair means or indulge in any unfair examination practices as the examination centres are under strict surveillance.'
    },
    {
        id: 18,
        text: 'No candidate shall be allowed to leave the Test Centre before the scheduled time for conclusion of Test.'
    },
    // {
    //     id: 19,
    //     text: 'Candidates are advised to check updates on website regularly. They should also check their mailbox on the registered E-mail address and SMS in their registered Mobile No. for latest updates and information.'
    // },
    {
        id: 19,
        text: 'NO REQUEST FOR CHANGE IN TEST DATE/ SESSION/ CENTRE/ VENUE WILL BE CONSIDERED UNDER ANY CIRCUMSTANCES.'
    },
    {
        id: 20,
        text: 'SC/ST/PWD candidates appearing for the written test will be reimbursed single second class railway fare from the nearest railway station of the mailing address to the place of test and back by the shortest route on production of ticket and proof of relevant certificate (caste/disability certificate) provided the distance is not less than 30 kms. Candidates eligible for the above reimbursement need to download & fill the Travel Expenses format (TE format available on website) and submit the duly filled in claim along with a copy of the caste certificate/disability certificate, copy of ticket, copy of admit card and hand over to the invigilator during the examination.'
    },
    // {
    //     id: 22,
    //     text: 'Anyone found to be disclosing, publishing, reproducing, transmitting, storing or facilitating transmission and storage of test contents in any form or any information therein in whole or part thereof or by any means i.e., verbal or written, electronic or mechanical or taking away the papers supplied in the test centre or found to be in unauthorised possession of test content will be considered as serious misconduct and will be debarred/disqualified from selection process. IOCL will take disciplinary and legal action as per rules and such cases will be reported to police, if necessary.'
    // },
    {
        id: 21,
        text: 'Candidates should check the particulars i.e., Name, Date of Birth, Photograph, Signature, Category, Sub-Category, etc., mentioned in E-Admit Card carefully and also eligibility in all respects as per advt.'
    },
    {
        id: 22,
        text: 'Your responses (answers) will be analysed with other candidates to detect patterns of similarity of right and wrong answers. If in the analytical procedure adopted in this regard, it is inferred/concluded that the response have been shared and scores obtained are not genuine/valid, your candidature may be cancelled and/or the result withheld'
    },
    {
        id: 23,
        text: 'This Admit Card DOES NOT guarantee selection in any way. It is only an invitation for the written examination.'
    },
    {
        id: 24,
        text: 'Use of calculators or any other electronic gadgets including mobile phone, books or any other material inside the examination center is strictly prohibited.'
    },
    {
        id: 25,
        text: 'The OMR sheet will not be replaced under any circumstances.'
    },
    {
        id: 26,
        text: 'Any candidates found using unfair means or violating any instructions or doing any undesirable activity would be debarred from the examination.'
    },
    {
        id: 27,
        text: 'The details printed on the E-Admit card must be checked by the candidate. In case non-receipt of Admit card or any error/ discrepancies related to the Admit card, the candidate is advised to report discrepancies, if any on email ID of Helpdesk from 10.00 AM to 05.00 PM on working days latest by 10 days before the date of exam alongwith supporting documents.'
    },
    {
        id: 28,
        text: 'BEFORE LEAVING THE EXAMINATION HALL, CANDIDATES MUST DEPOSIT HIS ADMIT CARD IN ORIGINAL, QUESTION BOOKLET AND OMR ANSWER SHEET TO THE INVIGILATOR AND ENSURE THAT HE/SHE HAS SIGNED THE ATTENDNACE SHEET FAILING WHICH HIS/HER CANDIDATURE WILL BE CANCELLED.'
    }
];

const Page2 = () => {
    // split instructions roughly so we can force print into two pages (page 2 and page 3)
    // use 10/11 split to try to balance printed content
    // const firstHalf = instructions.slice(0, 10)
    const secondHalf = instructions.slice(0, 30)

    return (
        <div>
            {/* print styles: reduced margins and clear page-break rules to control page count */}
            <style>{`
                @page { size: A4; margin: 6mm }
                @media print {
                    .print-page { padding: 6mm !important; margin: 0 auto !important; }
                    .print-hide { display: none !important; }
                    .page-break { page-break-after: always; break-after: page; }
                    /* reduce font slightly to pack content */
                    .print-page { font-size: 11px; line-height: 1.05; }
                }
            `}</style>

            {/* Page 2 - first part of instructions */}

            <h1 className="text-center font-bold text-lg md:text-xl mb-4 underline decoration-1 underline-offset-4">
                IMPORTANT INSTRUCTIONS TO CANDIDATES
            </h1>
            {/* <div className="space-y-3 text-sm md:text-sm">
                {firstHalf.map((item) => (
                    <div key={item.id} className="flex">
                        <span className="w-8 shrink-0 text-right pr-2">{item.id}.</span>
                        <div className="flex-1">
                            <p className="leading-tight">{item.text}</p>
                            {item.subItems && (
                                <div className="mt-1 space-y-1">
                                    {item.subItems.map((subItem, subIndex) => (
                                        <div key={subIndex} className="flex">
                                            <span className="w-8 shrink-0 text-right pr-2">{String.fromCharCode(97 + subIndex)})</span>
                                            <p className="flex-1 leading-tight">{subItem}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div> */}



            {/* <div className="page-break" /> */}

            {/* Page 3 - remaining instructions and notes */}
            <div className="max-w-4xl mx-auto bg-white p-4 sm:p-6 md:p-8 border border-black mt-2 print-page">
                <div className="space-y-3 text-sm md:text-sm">
                    {secondHalf.map((item) => (
                        <div key={item.id} className="flex">
                            <span className="w-8 shrink-0 text-right pr-2">{item.id}.</span>
                            <div className="flex-1">
                                <p className="leading-tight">{item.text}</p>
                                {item.subItems && (
                                    <div className="mt-1 space-y-1">
                                        {item.subItems.map((subItem, subIndex) => (
                                            <div key={subIndex} className="flex">
                                                <span className="w-8 shrink-0 text-right pr-2">{String.fromCharCode(97 + subIndex)})</span>
                                                <p className="flex-1 leading-tight">{subItem}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                    <div className="text-right mt-6">
                        <p>Sd/-</p>
                        <p>DGM I/c (ER), Eastern Region</p>
                    </div>
                </div>

                <div className="mt-6">
                    <p className="leading-tight">
                        IOCL will implement Social Distancing measures as per GOI guidelines as far as practical in current scenario of COVID -19 to ensure health & safety of the candidates. Adequate sanitisation measures are implemented for safety of all without compromising the high standards, sanctity, and fairness in conduct of the examination. Candidates are also required to adhere to guidelines and follow Social Distancing and hygiene to ensure safety & health of their own and fellow candidates. For safety purposes, IOCL strongly advises candidates not to bring anything other than permitted items.
                    </p>
                </div>

                <div className="text-center mt-6">
                    <p>(THIS IS A COMPUTER GENERATED LETTER AND DOES NOT REQUIRE SIGNATURE)</p>
                </div>

                <footer className="mt-4">
                    <hr className="border-t border-black mb-1" />
                </footer>
            </div>
        </div>
    );
};

export default Page2;
