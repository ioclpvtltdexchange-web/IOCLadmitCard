import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authAPI } from '../services/api'
import logo from '../assets/IOCLlogo.png'
import { toast } from 'react-toastify'
import Page2 from '../Components/Page2'

// small helper for rows
const DetailRow = ({ label, value, labelClasses = 'w-[35%] font-bold p-1 border-r border-black', valueClasses = 'w-[65%] p-1', containerClasses = 'flex border-b border-black text-sm' }) => (
    <div className={containerClasses}>
        <div className={labelClasses}>{label}</div>
        <div className={valueClasses}>{value}</div>
    </div>
)

const AdmitCard = () => {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(true)
    const [user, setUser] = useState(null)
    const [error, setError] = useState(null)



    // Format DOB as password (e.g., "14/02/2000" → "14022000")
    const formatDOBAsPassword = (dob) => {
        if (!dob) return ''
        try {
            const d = new Date(dob)
            if (isNaN(d)) {
                // Try parsing DD/MM/YYYY format
                const parts = dob.split('/')
                if (parts.length === 3) {
                    return parts.join('')
                }
                return ''
            }
            const day = String(d.getDate()).padStart(2, '0')
            const month = String(d.getMonth() + 1).padStart(2, '0')
            const year = d.getFullYear()
            return `${day}${month}${year}`
        } catch (e) {
            return ''
        }
    }

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                setLoading(true)
                const res = await authAPI.profile()
                const user = res.data.user

                // Strict payment verification: only proceed if payment status is explicitly 'verified'
                const isPaymentVerified = user?.paymentDetails?.paymentStatus === 'verified'

                if (!isPaymentVerified) {
                    toast.error('Your payment is not verified. Please complete payment to view admit card.')
                    navigate('/')
                    return
                }

                // Generate roll number from backend if not already generated
                try {
                    const rollRes = await authAPI.generateRollNumber()
                    user.rollNumber = rollRes.data.rollNumber
                } catch (rollErr) {
                    console.error('Error generating roll number', rollErr)
                    // Continue anyway with user data
                }

                setUser(user)
            } catch (err) {
                console.error('Error fetching profile', err)
                setError('Failed to load profile. Please login again.')
            } finally {
                setLoading(false)
            }
        }

        fetchProfile()
    }, [navigate])

    const postNameMap = {
        JTF12025: 'Junior Technician',
        BLR12025: '(Boiler/Driver)',
        CLE12025: 'Clerk',
    }

    const getAddressString = (addr) => {
        if (!addr) return ''
        if (typeof addr === 'string') return addr
        const parts = [addr.addressLine1, addr.addressLine2, addr.cityDistrict, addr.state, addr.pincode]
        return parts.filter(Boolean).join(', ')
    }

    const getDOB = (u) => {
        return (
            u?.dob ||
            u?.dateOfBirth ||
            u?.DOB ||
            u?.dobDetails?.dateOfBirth ||
            u?.personalDetails?.dob ||
            ''
        )
    }

    const formatDate = (iso) => {
        if (!iso) return ''
        const d = new Date(iso)
        if (isNaN(d)) return iso
        const day = String(d.getDate()).padStart(2, '0')
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
        const month = monthNames[d.getMonth()]
        const year = d.getFullYear()
        return `${day} ${month} ${year}`
    }

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading profile...</div>
    if (error) return (
        <div className="min-h-screen flex flex-col items-center justify-center">
            <p className="text-red-600 mb-4">{error}</p>
            <button onClick={() => (window.location.href = '/')} className="bg-blue-600 text-white px-4 py-2 rounded">Go to Login</button>
        </div>
    )

    const data = {
        // render important fields in UPPERCASE as requested
        name: (user?.fullName || user?.personalDetails?.fullName || user?.userId || '').toUpperCase(),
        fatherName: (user?.personalDetails?.fatherName || '').toUpperCase(),
        // Registration number is the user ID
        registrationNo: (user?.userId || '').toUpperCase(),
        // Roll number fetched from backend
        rollNumber: (user?.rollNumber || '—'),
        candidatePassword: formatDOBAsPassword(getDOB(user)),
        postCode: user?.postCode || '',
        postName: postNameMap[user?.postCode] || '',
        dob: formatDate(getDOB(user)),
        category: (user?.personalDetails?.category || '').toUpperCase(),
        address: (getAddressString(user?.correspondenceAddress) || getAddressString(user?.permanentAddress) || '').toUpperCase(),
        centerName: user?.examCenterName || 'KEDARNATH INFOTECH PVT LTD',
        examCenter: user?.examCenter || `KENDUI NEAR M.S.Y B.ED COLLEGE SWARAJPURI KENDUI BODHGAYA ROAD-823001 GAYA BIHAR
`,
        reportingTime: '09.00 A.M.',
        gateClosingTime: '09.30 A.M.',
        dateTimeOfExam: '07/12/2021 (SUNDAY) / 10.00 A.M. TO 11.30 A.M.',
        photoUrl: user?.documentDetails?.passportPhoto || user?.documentDetails?.photo || null,
        signatureUrl: user?.documentDetails?.signature || null,
    }

    const QR_URL = 'https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=IOCL-Admit-Card-' + encodeURIComponent(data.rollNumber)

    // print-friendly styles: reduce margins, shrink fonts, hide non-essential visuals (logo/QR), and normalize signature for print
    const printStyles = `
        @page { size: A4; margin: 6mm }
        @media print {
            .admit-container { padding: 4mm !important; margin: 0 auto !important; font-size: 11px !important; }
            /* Ensure header and images are visible when printing */
            img.logo { display: block !important; width: auto !important; height: 80px !important; }
            img.qrimg { display: block !important; }
            /* Keep photos/signature sizes appropriate for print */
            .photo img, .photo { width: 90px !important; height: 110px !important; }
            img[alt="Candidate Signature"] { transform: none !important; width: 140px !important; height: 40px !important; object-fit: contain !important; }
            .self-decl, .instructions, table { font-size: 10px !important; line-height: 1.05 !important; }
            .page-break { page-break-after: always; break-after: page; }
            .max-w-4xl { max-width: 100% !important; }
        }
    `

    const handleLogout = async () => {
        try {
            await authAPI.logout()
        } catch (err) {
            console.warn('Logout request failed', err)
        }
        // clear local auth state and redirect to login
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        window.location.href = '/'
    }

    const handlePrint = () => {
        // hide interactive elements via CSS during print (Tailwind 'print:hidden' used on the container)
        window.print()
    }

    return (
        <div className="p-4 sm:p-8 font-sans text-black">
            <style>{printStyles}</style>
            <div className="max-w-4xl mx-auto bg-white border-2 border-black p-4 admit-container">

                {/* Header */}
                <header className="text-center mb-2">
                    <h1 className="text-lg font-bold">INDIAN OIL CORPORATION EXCHANGE PRIVATE LIMITED.</h1>
                    <h2 className="text-lg font-bold">E-ADMIT CARD</h2>
                </header>

                {/* Company Info */}
                <div className="flex justify-between items-center border-t-2 border-b-2 border-black py-2">
                    <div className="w-1/5 flex justify-center items-center ">
                        <img src={logo} alt="Indian Oil Logo" className="h-20 logo" />
                    </div>
                    <div className="w-3/5 text-center">
                        <h3 className="text-xl font-bold">Indian Oil Corporation Exchange Limited</h3>
                        <p className="text-sm">Indian Oil Bhavan, Gariahat Road (South), Dhakuria</p>
                        <p className="text-sm">Kolkata - 700068</p>
                    </div>
                    <div className="w-1/5 flex justify-center items-center ">
                        <img src={QR_URL} alt="QR Code" className="h-24 w-24 qrimg" />
                    </div>
                </div>

                {/* Advt No. */}
                <div className="text-center text-sm font-semibold py-1 border-b-2 border-black">
                    Advt No. IOCL/MKTG/ER/APPR/2021-22/1
                </div>

                {/* Main Details Section */}
                <div className="flex border-b-2 border-black border-r-2">
                    {/* Left Side - Candidate Details */}
                    <div className="w-3/4 border-r-2 border-black border-l-2">
                        <div className="border-t  border-black">
                            <DetailRow label="Name of the Candidate:" value={data.name || '—'} />
                            <DetailRow label="Father's/ Husband's Name:" value={data.fatherName || '—'} />

                            <div className="flex border-b border-black text-sm">
                                <div className="w-[35%] font-bold p-1 border-r border-black">Candidate's Roll No.:</div>
                                <div className="w-[30%] p-1 border-r border-black">{data.rollNumber || '—'}</div>
                                <div className="w-[15%] font-bold p-1 border-r border-black">D.O.B:</div>
                                <div className="w-[20%] p-1">{data.dob || '—'}</div>
                            </div>
                            <div className="flex border-b border-black text-sm">
                                <div className="w-[35%] font-bold p-1 border-r border-black">Candidate Password:</div>
                                <div className="w-[65%] p-1">{data.candidatePassword || '—'}</div>
                            </div>

                            <DetailRow label={<>Post Code / Post Name :</>} value={`${data.postCode || '—'}${data.postName ? ' / ' + data.postName : ''}`} />

                            <div className="flex border-b border-black text-sm">
                                <div className="w-[35%] font-bold p-1 border-r border-black">Category:</div>
                                <div className="w-[30%] p-1 border-r border-black">{data.category || '—'}</div>
                                <div className="w-[35%] p-1"></div>
                            </div>

                            <DetailRow label="Registration No.:" value={data.registrationNo || '—'} />
                            <DetailRow label="Address of the Candidate:" value={data.address || '—'} />
                            <DetailRow label="Examination Center" value={data.centerName} containerClasses='flex text-sm font-bold border-b border-black' />
                            <DetailRow label="Address of Examination Centre:" value={data.examCenter} containerClasses='flex text-sm font-bold border-b border-black' />
                        </div>

                        <div className="border-b border-black">
                            <DetailRow label="Reporting Time:" value={data.reportingTime} labelClasses="w-[35%] font-bold p-1 border-r border-black" valueClasses="w-[65%] p-1 font-bold" />
                            <DetailRow label="Gate Closing Time:" value={data.gateClosingTime} labelClasses="w-[35%] font-bold p-1 border-r border-black" valueClasses="w-[65%] p-1 font-bold" />
                            <DetailRow label="Date and Time of Examination:" value={data.dateTimeOfExam} labelClasses="w-[35%] font-bold p-1 border-r border-black " valueClasses="w-[65%] p-1 font-bold" />
                            {/* <div className="flex text-sm">
                                <div className="w-[35%] font-bold p-1 border-r border-black">Date and Time of Examination:</div>
                                <div className="w-[65%] p-1 font-bold flex justify-between">
                                    <span>07/12/2021 (SUNDAY)</span>
                                    <span>11.00 A.M. TO 12.30 P.M.</span>
                                </div>
                            </div> */}
                        </div>

                    </div>

                    {/* Right Side - Photo and Signatures */}
                    <div className="w-1/4 p-2 flex flex-col justify-between items-center text-center text-sm">
                        <div>
                            <div className="p-1 mb-1">
                                {data.photoUrl ? (
                                    // eslint-disable-next-line jsx-a11y/img-redundant-alt
                                    <img src={data.photoUrl} alt="Candidate Photograph" className="w-32 h-40 object-cover mx-auto photo" />
                                ) : (
                                    <img src="https://i.imgur.com/K2kK5vY.jpeg" alt="Candidate Photograph" className="w-32 h-40 object-cover mx-auto photo" />
                                )}
                            </div>
                            <p className="font-semibold">Candidate Photograph</p>
                        </div>
                        <div className="my-4">
                            <div className="p-1 mb-1 h-16 flex items-center justify-center">
                                {data.signatureUrl ? (
                                    <img
                                        src={data.signatureUrl}
                                        alt="Candidate Signature"
                                        // rotate for screen; print CSS will normalize
                                        style={{ width: '160px', height: '60px', objectFit: 'contain' }}
                                    />
                                ) : (
                                    <img
                                        src="https://i.imgur.com/p23554F.png"
                                        alt="Candidate Signature"
                                        style={{ transform: 'rotate(90deg)', width: '140px', height: '60px', objectFit: 'contain' }}
                                    />
                                )}
                            </div>
                            <p className="font-semibold">Signature of Candidate</p>
                        </div>
                        <div className="w-full">
                            <div className="h-16 mb-1"></div>
                            <hr className="border-black" />
                            <p className="font-semibold mt-1">Signature of Examination Authority</p>
                        </div>
                    </div>
                </div>

                {/* Self Declaration */}
                <div className="mt-10 text-s text-center self-decl">
                    {/* <div className="text-center">
                        <h3 className="font-bold text-sm underline">SELF DECLARATION</h3>
                        <p>(Must be filled by the candidates)</p>
                    </div> */}
                    <div className="mt-2">
                        {/* <p className="mb-2">1. I, _____________________, resident of _____________________, do hereby, declare the following: That, I have read the Instructions, Guidelines and relevant orders pertaining to COVID-19 pandemic. I have read information Bulletin, Instructions and Notices related to this examination available on the website 'www.iocl.com'</p> */}
                        {/* <p className="mb-2">2. I have in the last 14 days (please tick, wherever it is applicable to you, otherwise leave blank):</p>
                        <div className="ml-4">
                            <p>a) the following flu-like symptoms:</p>
                            <div className="flex justify-around items-center my-2">
                                <div className="flex items-center space-x-1"><span>Fever:</span> <span className="w-4 h-4 border border-black inline-block"></span></div>
                                <div className="flex items-center space-x-1"><span>Cough:</span> <span className="w-4 h-4 border border-black inline-block"></span></div>
                                <div className="flex items-center space-x-1"><span>Breathlessness:</span> <span className="w-4 h-4 border border-black inline-block"></span></div>
                                <div className="flex items-center space-x-1"><span>Sore throat/ Runny Nose:</span> <span className="w-4 h-4 border border-black inline-block"></span></div>
                                <div className="flex items-center space-x-1"><span>Body ache:</span> <span className="w-4 h-4 border border-black inline-block"></span></div>
                            </div>
                            <p>Others - Please specify: .........................................................................................................</p>
                            <div className="flex justify-between items-start my-1">
                                <p>b) been in close contact with a confirmed case of the COVID-19. ('Close contact' means being at less than one meter for more than 15 minutes.)</p>
                                <span className="w-4 h-4 border border-black shrink-0 ml-2"></span>
                            </div>
                            <div className="flex justify-between items-start my-1">
                                <p>c) not been in close contact with a person suffering from COVID-19 and am NOT under mandatory quarantine</p>
                                <span className="w-4 h-4 border border-black shrink-0 ml-2"></span>
                            </div>
                            <div className="flex justify-between items-start my-1">
                                <p>d) travelled the following cities/country in the last 14 days prior to arriving at the Centre.</p>
                                <span className="w-4 h-4 border border-black shrink-0 ml-2"></span>
                            </div>
                        </div> */}

                        {/* <table className="w-full border-collapse border border-black text-center my-2">
                            <thead>
                                <tr>
                                    <th className="border border-black p-1"></th>
                                    <th className="border border-black p-1">1st City</th>
                                    <th className="border border-black p-1">2nd City</th>
                                    <th className="border border-black p-1">3rd City</th>
                                    <th className="border border-black p-1">4th City</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="border border-black p-1 text-left">Name the cities/ country</td>
                                    <td className="border border-black p-1 h-6"></td>
                                    <td className="border border-black p-1"></td>
                                    <td className="border border-black p-1"></td>
                                    <td className="border border-black p-1"></td>
                                </tr>
                                <tr>
                                    <td className="border border-black p-1 text-left">Date of Arrival in Centre City</td>
                                    <td className="border border-black p-1 h-6"></td>
                                    <td className="border border-black p-1"></td>
                                    <td className="border border-black p-1"></td>
                                    <td className="border border-black p-1"></td>
                                </tr>
                            </tbody>
                        </table> */}

                        {/* <p className="my-1">3. The health and wellbeing of our community is our first priority; therefore the centre reserves the right to deny entry to its premises.</p>
                        <p className="my-1">4. I/ we have read the detailed "IMPORTANT INSTRUCTIONS TO CANDIDATES" as given on Page-2&3 and abide by the same.</p> */}

                        <div className="flex my-4 h-50">
                            <div className="w-1/2 border border-black p-2 flex flex-col justify-start items-center">
                                <p>Candidate's Photo (To be pasted-same as uploaded on Application Form)</p>
                            </div>
                            <div className="w-1/2 border-t border-b border-r border-black p-2 flex flex-col justify-start items-center">
                                <p>Candidate Signature</p>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Footer Note */}
                <div className="text-center font-bold text-xs mt-2">
                    <p>The above undertaking has to be filled up in advance before reaching the centre and hand over the Admit card to invigilator</p>
                </div>
                <Page2 />

                {/* Footer with actions - placed under Page2 */}
                <div className="flex justify-center gap-2 mt-4 print:hidden">
                    <button onClick={handlePrint} className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded">Print</button>
                    <button onClick={handleLogout} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded">Logout</button>
                </div>
            </div>
        </div>
    )
}

export default AdmitCard
