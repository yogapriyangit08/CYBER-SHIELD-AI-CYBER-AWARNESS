// ==========================================
// LARGE QUESTION BANKS (RANDOMIZED EACH RUN)
// ==========================================

const allChatScenarios = [
    {
        sender: "+91 91234 56789 (Minsara Variyam)",
        message: "AVASARAM: Ungal maatha current bill update aagala. Innikki iravu 9:30-kku current cut aagum. Udane engal officer-kku call pannunga illa indha link-a click pannunga: http://bit.ly/eb-bill-pay99",
        options: [
            { text: "Bill update panna link-a click panni ₹10 pay pannunga", safe: false, explanation: "❌ Idhu mosadi! Minsara variya office personal mobile number-lerundhu illa bit.ly short link moolama current cut warning anuppa maattaanga." },
            { text: "Ignore pannitu number-a block seithu official EB app-la check pannunga", safe: true, explanation: "✅ Nalla mudivu! Bill details-a official app illa website-la mattum verify pannunga." },
            { text: "Current cut aagakoodadhunu call panni OTP share pannunga", safe: false, explanation: "❌ Sandhegamana message-la irukkura number-ku call pannadheenga; OTP share pannadheenga. Idha use panni scammer unga bank account-a kaali pannalaam." }
        ]
    },
    {
        sender: "UPI-REWARD-ALERT",
        message: "Vaazhthukkal! GPay-la ₹4,999 cashback win pannirukkeenga! Unga UPI app open panni, ₹4,999 receive panna collect request-la UPI PIN enter pannunga.",
        options: [
            { text: "₹4,999 reward claim panna UPI PIN enter pannunga", safe: false, explanation: "❌ Idhu mosadi! Panam RECEIVE panna UPI PIN thevaiye illa. PIN enter pannina unga account-lendhu panam pogum." },
            { text: "Collect request-a reject panni spam-nu report pannunga", safe: true, explanation: "✅ Correct! UPI PIN panam anuppuradhukku mattum; cashback receive panna thevai illa." }
        ]
    },
    {
        sender: "+91 88001 12233 (Part-time Velai)",
        message: "Vanakkam! Veetilirundhe oru mani neram velai seithu YouTube videos like pannina daily ₹3,000 - ₹5,000 sambadhikkalaam. ₹150 welcome bonus-kku udane enga Telegram group-la join pannunga!",
        options: [
            { text: "Telegram-la join panni VIP task upgrade-kku ₹1,000 pay pannunga", safe: false, explanation: "❌ Idhu task scam! Nambikkai vara aarambathula konjam panam kuduppaanga; appuram prepaid VIP task-nu solli periya thogaiya emaathuvaanga." },
            { text: "Block panni job scam-nu report pannunga", safe: true, explanation: "✅ Nalla kandupidicheenga! Telegram-la videos like pannina easy money-nu solradhu common online scam." }
        ]
    },
    {
        sender: "+91 70442 99810 (CBI Cyber Cell)",
        message: "DIGITAL ARREST NOTICE: Unga peyar-la illegal porutkal irukkura FedEx parcel Mumbai Airport-la pidipattirukku. Udane Skype video call-la irunga; illaina arrest warrant varum.",
        options: [
            { text: "Skype video call-la join panni verification-kku panam anuppunga", safe: false, explanation: "❌ Idhu mosadi! Indian Police-um CBI-yum Skype/WhatsApp video call-la digital arrest panna maattaanga; panamum kekka maattaanga." },
            { text: "Call-a cut panni cybercrime.gov.in-la report pannunga illa 1930-ku call pannunga", safe: true, explanation: "✅ Correct! Digital arrest-nu mirattaradhu poi. Call-a cut pannitu 1930-ku call pannunga." }
        ]
    },
    {
        sender: "DELHIVERY-TRACK",
        message: "Address muzhumaiya illaadhadhaal unga parcel deliver aagala. 12 mani nerathukkulla indha link-la address update panni ₹5 redelivery charge pay pannunga: http://delhivery-update-pkg.xyz",
        options: [
            { text: "₹5 charge pay panna debit card details enter pannunga", safe: false, explanation: "❌ Idhu phishing! Fake ₹5 courier page moolama card number, CVV, OTP ellathayum thirudalaam." },
            { text: "Link-a ignore panni official courier website-la tracking check pannunga", safe: true, explanation: "✅ Nalla seyal! Tracking number-a official courier app illa website-la mattum check pannunga." }
        ]
    },
    {
        sender: "+91 98111 22334 (Unknown Friend)",
        message: "Hi! Naan unga appa friend. Thappa ₹15,000 anuppa sonnaaru; aana naan ₹51,000 anuppitten! ₹36,000-a udane thiruppi anuppunga, naan hospital-la irukken.",
        options: [
            { text: "Fake credit SMS-a nambi ₹36,000 thiruppi anuppunga", safe: false, explanation: "❌ Fake SMS scam! Unmaiyila panam anuppaama, bank credit message maadhiri SMS mattum anuppuvaanga." },
            { text: "Official bank app-la balance check panni appa-kitta mudhala pesunga", safe: true, explanation: "✅ Nalla yosichinge! Panam thiruppi anuppuradhukku munnaadi official banking app-la balance verify pannunga." }
        ]
    },
    {
        sender: "INSTA-COPYRIGHT-HELP",
        message: "Meta Support: Unga Instagram account-la copyright problem kandupidichirukkom. 24 mani nerathula profile delete aagum. Inga appeal pannunga: http://instagram-badge-appeal.co",
        options: [
            { text: "Link-la Instagram username, password use panni login pannunga", safe: false, explanation: "❌ Account thiruttu! Fake copyright link moolama unga login details-a thirudi 2FA-vayum bypass panna muyarchippaanga." },
            { text: "Message-a ignore panni app settings-la Emails from Instagram section check pannunga", safe: true, explanation: "✅ Safe choice! Instagram random DM illa veli link moolama copyright warning anuppaadhu." }
        ]
    },
    {
        sender: "FASTAG-KYC-ALERT",
        message: "Vaaganam owner-kku: KYC pending irukkaradhaal unga FASTag innikku block aagum. Udane PAN, Aadhaar update pannunga: http://fastag-kyc-online.in",
        options: [
            { text: "Link-a click panni PAN details-um OTP-yum upload pannunga", safe: false, explanation: "❌ Mosadi! Fake FASTag KYC link moolama identity documents-um bank OTP-yum thirudalaam." },
            { text: "FASTag issue panna bank-oda official portal-la mattum KYC update pannunga", safe: true, explanation: "✅ Correct! SMS-la varra third-party KYC link-a click pannadheenga." }
        ]
    },
    {
        sender: "OFFICE-DOCUMENT-SHARE",
        message: "Unga colleague Teams-la shared document link anuppi, 5 nimishathukkulla Microsoft password use panni login pannalana access close aagumnu solraanga. Address bar-la microsoft-sharepoint.verify-account.example-nu irukku.",
        options: [
            { text: "Page-la HTTPS irukku; adhanaala password enter pannunga", safe: false, explanation: "❌ HTTPS connection-a mattum secure pannum; website unmaiyaanadhu-nu prove pannaadhu. Link-oda actual domain official Microsoft domain illa." },
            { text: "Tab-a close panni, saved bookmark illa official Microsoft 365 app moolama open pannitu colleague-kitta Teams-kku veliya verify pannunga", safe: true, explanation: "✅ Correct! Familiar name, urgent deadline, HTTPS irundhaalum domain-a check panni vera trusted channel-la verify pannunga." },
            { text: "Link-ai team chat-la forward panni vera yaaravadhu open panna solunga", safe: false, explanation: "❌ Suspicious link-a yaarukkum forward pannadheenga. IT/security team-kku report panni, official service moolama document-a confirm pannunga." }
        ]
    },
    {
        sender: "VENDOR-INVOICE-UPDATE",
        message: "Regular vendor-oda email thread-la pudhu bank account number-oda invoice vandhirukku. Payment innikku panna solli irukkaanga; reply mail-la account change confirm pannitaanga.",
        options: [
            { text: "Email thread same-a irukku; pudhu account-ku udane transfer pannunga", safe: false, explanation: "❌ Existing email thread compromise aagirukkalaam. Reply email mattum account change-a verify panna podhaadhu." },
            { text: "Payment-a hold panni, already therinja phone number-la vendor-a call seithu account change verify pannunga; apram company process follow pannunga", safe: true, explanation: "✅ Nalla decision! Payment details maari irundha, message-la kudutha contact use pannaama independently therinja number moolama verify pannunga." },
            { text: "Invoice amount chinna thogaiya irundha first pay panni paarkkalaam", safe: false, explanation: "❌ Small test payment-kooda wrong account-ku pogalaam. Official verification mudiyum varaikkum payment panna vendaam." }
        ]
    },
    {
        sender: "MFA-HELPDESK",
        message: "Unga phone-ku thodarndhu 8 sign-in approval requests varudhu. Adutha request-a approve pannunga, illaina unga account lock aagumnu call-la oruthar solraanga.",
        options: [
            { text: "Account lock aagakoodadhunu oru request-a approve pannunga", safe: false, explanation: "❌ Idhu MFA fatigue attack-a irukkalaam. Neenga start pannadha sign-in request-a approve pannaadheenga." },
            { text: "Ella request-um deny seithu, call-a cut pannitu official app/site-la password maathi security team-kku report pannunga", safe: true, explanation: "✅ Correct! Unexpected MFA prompt-ai deny pannunga. Unga account official site-la irundhu secure seithu IT/security team-kku sollunga." },
            { text: "Caller-kitta verification code solli avar unga account-a unlock panna vidunga", safe: false, explanation: "❌ Verification code-ai yaarukkum sollaadheenga. Genuine support staff-um one-time code kekka koodaadhu." }
        ]
    },
    {
        sender: "PARKING-QR-PAYMENT",
        message: "Parking meter-la QR sticker mela innoru QR sticker ottirukku. Scan pannina payment page vandhu, UPI collect request approve pannina ticket kidaikkumnu solradhu.",
        options: [
            { text: "QR scan pannadhunaala official-nu nambi collect request approve pannunga", safe: false, explanation: "❌ QR sticker replace pannirukkalaam. Collect request approve pannina unga account-lendhu panam pogalaam." },
            { text: "Request-a reject seithu, meter-la irukkura official app/payment instructions use pannunga; sticker suspicious-a irundha staff-kitta sollunga", safe: true, explanation: "✅ Correct! QR code yaarum ottalaam. Payment recipient details-um official payment method-um verify pannunga." },
            { text: "Request-a approve pannaama UPI PIN mattum enter seithu recipient verify pannunga", safe: false, explanation: "❌ Unknown payment page-la UPI details enter pannadheenga. Collect request-ai reject panni official channel use pannunga." }
        ]
    },
    {
        sender: "FAMILY-WHATSAPP",
        message: "Unga cousin-oda WhatsApp account-lendhu voice note vandhirukku: avanga phone problem-la irukku, urgent-a rent-ku ₹18,000 anuppa sollraanga. Avanga number-um profile photo-vum familiar-a irukku.",
        options: [
            { text: "Voice familiar-a irukku; chat-la anuppina UPI ID-ku panam anuppunga", safe: false, explanation: "❌ Account compromise aagirukkalaam; profile photo-um voice note-um mattum identity prove pannaadhu." },
            { text: "Panam anuppuradhukku munnaadi, already therinja vera phone number-la call seithu unga cousin-kitta verify pannunga", safe: true, explanation: "✅ Correct! Urgent money request-ai andha compromised chat-kku veliya trusted number moolama verify pannunga." },
            { text: "Cousin-oda WhatsApp chat-la avanga bank OTP ketu account confirm pannunga", safe: false, explanation: "❌ OTP-ai family-kitta kooda share panna vendaam. Identity-ai independent-a verify pannunga." }
        ]
    },
    {
        sender: "PUBLIC-WIFI-LOGIN",
        message: "Airport free Wi-Fi login page Google password-um card details-um ketkudhu. Page-la airport logo irukku; network name-um airport peyar maadhiri irukku.",
        options: [
            { text: "Airport logo irukku; Google password enter panni connect pannunga", safe: false, explanation: "❌ Logo-um network peyarum fake-a copy pannalaam. Public Wi-Fi login page-la email password/card details kudukka vendaam." },
            { text: "Wi-Fi-a disconnect seithu, staff-kitta official network name verify pannunga; sensitive work-kku mobile data use pannunga", safe: true, explanation: "✅ Nalla mudivu! Public Wi-Fi network-ai staff moolama verify pannunga. Sensitive account access-kku trusted connection use pannunga." },
            { text: "Same password enga vera use pannala-na enter pannalaam", safe: false, explanation: "❌ Login page fake-a irukkalaam; kudukkura password-a attacker capture pannalaam. Official-a verify pannina network mattum use pannunga." }
        ]
    },
    {
        sender: "MOBILE-NETWORK-SUPPORT",
        message: "Unga phone-ku thideernu signal illa. WhatsApp-la mobile operator support-nu solli message vandhu, eSIM restore panna SMS-la vandha OTP-ai reply pannunga-nu kekkuraanga.",
        options: [
            { text: "Network thirumba vara OTP-ai WhatsApp-la anuppunga", safe: false, explanation: "❌ OTP-ai share pannina unga SIM/eSIM control vera yaaridam pogalaam. Operator-oda official support-kku mattum pesunga." },
            { text: "OTP share pannaama, official app illa SIM card-la irukkura number moolama operator-ai contact seithu, bank accounts-aiyum monitor pannunga", safe: true, explanation: "✅ Correct! Sudden signal loss SIM-swap risk-a irukkalaam. Operator-ai trusted channel-la contact seithu account security check pannunga." },
            { text: "WhatsApp profile-la operator logo irukkaradhaal identity confirm aagiduchu-nu nambunga", safe: false, explanation: "❌ Profile logo identity verification illa. OTP-ai share pannaama official support number moolama contact pannunga." }
        ]
    },
    {
        sender: "DOC-SHARE-APP",
        message: "Colleague share pannina salary spreadsheet open panna, 'QuickPDF Viewer' app Google account-la sign in seithu Gmail read panna permission kekkudhu. File urgent-nu message-la sollirukku.",
        options: [
            { text: "Salary file urgent; permission grant panni open pannunga", safe: false, explanation: "❌ PDF viewer-kku Gmail read permission thevai illai. App permission overbroad-a irukku; file share account compromise aagirukkalaam." },
            { text: "Permission deny seithu page close pannunga; colleague-ai vera channel-la verify seithu IT/security team-kku report pannunga", safe: true, explanation: "✅ Nalla catch! OAuth permission ketkumbodhu app yaaru, enna access kekkudhu-nu check pannunga. Thevai illaadha permission grant pannaadheenga." },
            { text: "Permission grant pannitu apram Google account password maathidalaam", safe: false, explanation: "❌ Permission grant pannina app-ku access kidaikkum; password maatharadhu mattum granted access-ai revoke pannaadhu. Grant pannaama report pannunga." }
        ]
    },
    {
        sender: "ONLINE-REFUND-DESK",
        message: "Online shop refund team-nu solli call pannavanga, refund receive panna screen-sharing app install seithu UPI app open panna solraanga. Avanga order number-um correct-a solraanga.",
        options: [
            { text: "Order number correct; screen share panni refund receive pannunga", safe: false, explanation: "❌ Order detail therinjirukkaradhu identity proof illa. Screen sharing moolama payment details/OTP paarkkalaam; refund receive panna UPI PIN thevai illa." },
            { text: "Call-a cut panni, shop-oda official app/site-la refund status check seithu app moolama support contact pannunga", safe: true, explanation: "✅ Correct! Remote access app install pannaadheenga. Refund-ai official order page-la verify pannunga." },
            { text: "UPI PIN type pannaama screen sharing mattum allow pannunga", safe: false, explanation: "❌ Screen-sharing app moolama sensitive info paarkkavo, phone control seyyavo mudiyum. Install pannadheenga." }
        ]
    },
    {
        sender: "PASSWORD-VAULT-ALERT",
        message: "Password manager-nu solli email vandhirukku: unga vault 30 nimishathula lock aagum; recovery panna backup file export seithu, master password-oda reply pannunga-nu solludhu. Sender address official service peyar maadhiri irukku.",
        options: [
            { text: "Account lock aagakoodadhunu backup file-um master password-um reply pannunga", safe: false, explanation: "❌ Password manager-oda master password-um exported vault-um migavum sensitive. Email sender peyar mattum unmaiyaana address-nu prove pannaadhu." },
            { text: "Email link-ai use pannaama official app/site-ai neradiya open panni alert verify seithu, email-ai phishing-nu report pannunga", safe: true, explanation: "✅ Correct! Password vault alert-ai trusted bookmark/app moolama verify pannunga. Master password, recovery key, vault file-ai email-la anuppaadheenga." },
            { text: "Sender address familiar-a theriyudhu; link-a click panni vault file download pannunga", safe: false, explanation: "❌ Display name/address lookalike-a irukkalaam; urgent link-ai nambaadheenga. Official app/site-la mattum account status check pannunga." }
        ]
    }
];

const allPhishingSites = [
    {
        url: "http://sbi-kyc-update-reward.in/login",
        secure: false,
        title: "SBI KYC Update Portal",
        body: "<h3>⚠️ Unga NetBanking account suspend pannappattulladhu!</h3><p>Account restore panna 2 mani nerathukkulla username, password, profile password enter pannunga.</p>",
        isGenuine: false,
        reason: "🚨 Idhu phishing scam! 'http://' secure illa; domain-um fake. SBI-oda official domain 'onlinesbi.sbi'."
    },
    {
        url: "https://www.incometax.gov.in/iec/foportal/",
        secure: true,
        title: "Income Tax Department e-Filing Portal",
        body: "<h3>Government of India-oda official Income Tax portal</h3><p>ITR file pannunga, return verify pannunga, refund status-a secure-a check pannunga.</p>",
        isGenuine: true,
        reason: "✅ Idhu unmaiyana website! HTTPS-um official '.gov.in' government domain-um use pannudhu."
    },
    {
        url: "https://arnazon-india-bigsale.com/iphone-offer",
        secure: true,
        title: "Amazon Great Indian Festival - ₹999 iPhone Offer!",
        body: "<h3>🎉 Lucky winner! iPhone 16 Pro ₹999 mattum!</h3><p>Offer claim panna adutha 2 nimishathukkulla Card/UPI-la ₹999 pay pannunga!</p>",
        isGenuine: false,
        reason: "🚨 Idhu phishing scam! Domain spelling-a paarunga: 'arnazon' (m-kku badhila r+n). HTTPS lock irundhaalum fake website card details-a thirudalaam."
    },
    {
        url: "https://uidai.gov.in/en/",
        secure: true,
        title: "UIDAI Aadhaar Sevai Portal",
        body: "<h3>En Aadhaar - e-Aadhaar download pannunga, update status check pannunga</h3><p>India muzhuvadhum Aadhaar sevai-kkaana official portal.</p>",
        isGenuine: true,
        reason: "✅ Idhu unmaiyana website! 'uidai.gov.in' Aadhaar-kkaana official Government of India portal."
    },
    {
        url: "https://netfIix-billing-renew.com/payment",
        secure: true,
        title: "Netflix Subscription Mudindhadhu - Card Update",
        body: "<h3>Unga membership niruththi vaikkappattulladhu!</h3><p>HD movies thodarndhu paarkka credit/debit card details marubadiyum enter pannunga.</p>",
        isGenuine: false,
        reason: "🚨 Idhu phishing scam! netfIix-la irukkura 'l' capital 'I' maadhiri irukku. Domain 'netflix.com' illa; 'netfIix-billing-renew.com'."
    },
    {
        url: "https://www.irctc.co.in/nget/train-search",
        secure: true,
        title: "IRCTC Railway Ticket Booking",
        body: "<h3>Indian Railways ticket book pannunga</h3><p>Train search pannunga, PNR status check pannunga, official ticket book pannunga.</p>",
        isGenuine: true,
        reason: "✅ Idhu unmaiyana website! 'irctc.co.in' Indian Railways-oda official ticket booking website."
    },
    {
        url: "http://free-5g-recharge-govt-yojana.blogspot.com",
        secure: false,
        title: "Arasu Ilavasa 5G Recharge Thittam 2026!",
        body: "<h3>🎁 84 naal unlimited 5G data ilavasama kidaikkum!</h3><p>Activate panna unga mobile number enter panni indha link-a 10 WhatsApp group-la share pannunga.</p>",
        isGenuine: false,
        reason: "🚨 Idhu phishing scam! Government thittam '.blogspot.com'-la nadakkaadhu; 10 WhatsApp group-ku forward pannavum sollaadhu."
    },
    {
        url: "https://cybercrime.gov.in/",
        secure: true,
        title: "National Cyber Crime Reporting Portal",
        body: "<h3>Government of India - Ministry of Home Affairs</h3><p>Online panam mosadi, social media kutram report pannunga; illa 1930 helpline-ku call pannunga.</p>",
        isGenuine: true,
        reason: "✅ Idhu unmaiyana website! 'cybercrime.gov.in' cyber crime report panna India arasaangathin official portal."
    },
    {
        url: "https://microsoft365-login.example.net/signin",
        secure: true,
        title: "Microsoft 365 - Shared File Sign-in",
        body: "<h3>Shared file-a paarkka sign in pannunga</h3><p>Indha secure page unga work password-ai verify seithu document open pannum.</p>",
        isGenuine: false,
        reason: "🚨 Idhu fake sign-in page! HTTPS irundhaalum, actual domain 'example.net'; Microsoft-oda official sign-in domain illa. Password enter pannaadheenga."
    },
    {
        url: "https://accounts.google.com/",
        secure: true,
        title: "Google Account Sign-in",
        body: "<h3>Google Account</h3><p>Official Google account sign-in page. URL domain 'accounts.google.com' nu irukkaradha check pannunga.</p>",
        isGenuine: true,
        reason: "✅ Indha mock page official 'accounts.google.com' domain-a kaattudhu. Aana login munnaadi address spelling-ai neengale verify pannunga."
    },
    {
        url: "https://sbi.co.in.verify-session.example.net/secure",
        secure: true,
        title: "SBI Secure Account Verification",
        body: "<h3>Bank account verify pannunga</h3><p>Unga account suspend aagum munnaadi customer ID, password, OTP enter pannunga.</p>",
        isGenuine: false,
        reason: "🚨 Idhu phishing! URL-la 'sbi.co.in' irundhaalum, website-oda actual domain 'example.net'. HTTPS lock domain-ai official-a maatraadhu; OTP/password enter pannaadheenga."
    },
    {
        url: "https://www.cert-in.org.in/",
        secure: true,
        title: "CERT-In - Indian Computer Emergency Response Team",
        body: "<h3>Indian cyber security advisories</h3><p>Cyber security alerts, advisories, and incident reporting details.</p>",
        isGenuine: true,
        reason: "✅ Idhu genuine CERT-In website. Official domain-ai exact-a check pannunga; ellaa genuine Indian government pages-um '.gov.in' end aaganum-nu illa."
    },
    {
        url: "https://npci-refund.example.net/upi/claim",
        secure: true,
        title: "NPCI UPI Refund Claim",
        body: "<h3>Pending UPI refund</h3><p>Refund credit panna UPI PIN enter seithu collect request approve pannunga.</p>",
        isGenuine: false,
        reason: "🚨 Idhu fake refund page! Actual domain 'example.net'; NPCI official domain illa. UPI PIN enter pannuvadhu payment authorize pannum, refund receive pannaadhu."
    },
    {
        url: "https://drive.google.com/drive/shared-with-me",
        secure: true,
        title: "Google Drive - Shared With Me",
        body: "<h3>Shared files</h3><p>Indha official Google Drive page-la files irukkalaam. File open pannumbodhu unexpected app permission request vandha gavaninga.</p>",
        isGenuine: true,
        reason: "✅ URL official 'drive.google.com' domain-la irukku. Aana genuine website-la irukkura ella shared file-um safe-nu artham illa; unexpected downloads/permissions-ai verify pannunga."
    },
    {
        url: "https://bluedart-redelivery.example.net/fee",
        secure: true,
        title: "Blue Dart Delivery - Address Fix",
        body: "<h3>Parcel return aagum!</h3><p>Address confirm panna ₹2 fee pay seithu card details-um OTP-yum enter pannunga.</p>",
        isGenuine: false,
        reason: "🚨 Idhu phishing! Actual domain 'example.net'; courier-oda official domain illa. Chinna fee, urgency, card/OTP request ellam red flags."
    },
    {
        url: "https://www.npci.org.in/what-we-do/upi/product-overview",
        secure: true,
        title: "NPCI UPI Product Overview",
        body: "<h3>UPI - National Payments Corporation of India</h3><p>UPI service pathi official product information.</p>",
        isGenuine: true,
        reason: "✅ Idhu NPCI-oda official 'npci.org.in' domain. Browser-la domain exact-a irukka-nu check pannunga; link text mattum nambadheenga."
    }
];

const passwordChallenges = [
    {
        text: "'@' symbol-um kuraindhadhu 2 numbers-um include pannunga",
        check: (pwd) => pwd.includes('@') && (pwd.match(/[0-9]/g) || []).length >= 2
    },
    {
        text: "'#' symbol-um kuraindhadhu 2 capital letters-um include pannunga",
        check: (pwd) => pwd.includes('#') && (pwd.match(/[A-Z]/g) || []).length >= 2
    },
    {
        text: "14 characters-kku mela vechukittu '!' illa '$' include pannunga",
        check: (pwd) => pwd.length >= 14 && (pwd.includes('!') || pwd.includes('$'))
    },
    {
        text: "'&' illa '*' include pannunga; '123' illa 'abc' sequence-a avoid pannunga",
        check: (pwd) => (pwd.includes('&') || pwd.includes('*')) && !/123|abc/i.test(pwd)
    },
    {
        text: "Kuraindhadhu 16 characters vechukittu, 3 vaarthaigalukku naduvula spaces use pannunga",
        check: (pwd) => pwd.length >= 16 && (pwd.match(/ /g) || []).length >= 2
    },
    {
        text: "Oru small letter, oru capital letter, oru number, rendu different symbols include pannunga",
        check: (pwd) => /[a-z]/.test(pwd) && /[A-Z]/.test(pwd) && /[0-9]/.test(pwd) && new Set(pwd.match(/[^A-Za-z0-9\s]/g) || []).size >= 2
    },
    {
        text: "Kuraindhadhu 18 characters use pannunga; 'password' illa unga peyar include pannaadheenga",
        check: (pwd) => {
            const name = participantName.trim().toLowerCase();
            return pwd.length >= 18 && !/password/i.test(pwd) && (name.length < 3 || !pwd.toLowerCase().includes(name));
        }
    }
];

const privacyQuestions = [
    {
        prompt: "Social media-la flight boarding pass photo post panniteenga. Adhula booking reference-um QR code-um theriyudhu. Ippo enna seiveenga?",
        options: [
            { text: "Post-ai delete seithu, airline-ai official contact moolama reach panni booking-ai monitor pannunga; future-la sensitive details-ai blur pannunga", safe: true, explanation: "✅ Correct! Boarding pass details moolama trip information/access kidaikkalaam. Public-a share pannina udane remove seithu airline-kitta verify pannunga." },
            { text: "Post-ai friends mattum paarkka privacy setting maathina podhum", safe: false, explanation: "❌ Already yaaravadhu screenshot eduthirukkalaam. Post-ai remove seithu booking-ai official channel-la check pannunga." },
            { text: "Booking reference therinjaalum QR code mattum safe; appadiye vidunga", safe: false, explanation: "❌ Boarding pass-la irukkura reference/QR sensitive travel details expose pannalaam. Remove seithu airline-kitta verify pannunga." }
        ]
    },
    {
        prompt: "Oru flashlight app install pannumbodhu contacts, SMS, microphone, location ellathukkum permission kekkudhu. App use panna enna seiveenga?",
        options: [
            { text: "Ella permission-um allow pannunga; app install aaganum", safe: false, explanation: "❌ Flashlight-kku indha permissions thevai illa. Thevai illaadha data access privacy risk." },
            { text: "Permissions deny seithu, trusted app store-la irundhu thevaiyaana minimal access mattum kekkura alternative app choose pannunga", safe: true, explanation: "✅ Nalla decision! App function-kku thevaiyaana permission mattum allow pannunga; suspicious app-ai uninstall/report pannunga." },
            { text: "App use pannitu apram permissions-a marandhuda maathunga", safe: false, explanation: "❌ App open irukkum bodhu data access pannalaam. Thevai illaadha permissions-ai mudhalil deny pannunga." }
        ]
    },
    {
        prompt: "Scholarship form-nu sollura website Aadhaar number, bank PIN, SMS OTP ellam kekkudhu. Form deadline innikku-nu kaattudhu. Best action enna?",
        options: [
            { text: "Deadline miss aagakoodadhunu ella details-um submit pannunga", safe: false, explanation: "❌ Bank PIN-um OTP-yum yaarukkum kudukka koodaadhu. Urgency scam pressure-a irukkalaam." },
            { text: "Page-a close seithu, scholarship-ai school/college official office illa government portal moolama verify pannunga; PIN/OTP share pannaadheenga", safe: true, explanation: "✅ Correct! Official source-la scheme verify pannunga. Aadhaar/financial data-ai thevai irundhaalum trusted official channel moolama mattum share pannunga." },
            { text: "OTP mattum enter pannunga; bank PIN ketta appuram decide pannalaam", safe: false, explanation: "❌ OTP-um sensitive authentication code. Unknown page-la Aadhaar, OTP, PIN enter pannaadheenga." }
        ]
    },
    {
        prompt: "Group project folder-la unga passport scan-um classmates-oda personal details-um irukku. Share setting 'Anyone with the link can edit' nu irukku. Eppadi maathuveenga?",
        options: [
            { text: "Link convenient-a irukku; edit permission-oda appadiye share pannunga", safe: false, explanation: "❌ Link kidaikkura yaarum files paarkkavo maathavo mudiyum; sensitive data expose aagum." },
            { text: "Thevaiyaana named accounts-kku mattum view access kuduthu, sensitive files-ai remove seithu access expiry/review set pannunga", safe: true, explanation: "✅ Correct! Least-privilege sharing use pannunga. Thevai illaadha personal documents-ai share panna vendaam." },
            { text: "Group chat-la link anuppi, members-kitta forward panna vendaam-nu sollunga", safe: false, explanation: "❌ Link-ai yaaravadhu forward pannalaam. Sharing permission-ai restricted accounts-kku mattum set pannunga." }
        ]
    },
    {
        prompt: "Public AI chatbot-la assignment help kekka, unga internship customer list-ai names, phone numbers-oda paste panna ninaikkireenga. Enna seiveenga?",
        options: [
            { text: "Names mattum remove pannitu phone numbers-oda paste pannunga", safe: false, explanation: "❌ Phone numbers-um personal data. Public service-la confidential/customer data upload panna koodaadhu." },
            { text: "Data-ai paste pannaama, personal details illadha general example use pannunga; work data thevai-na organization-approved tool-ai use pannunga", safe: true, explanation: "✅ Correct! Confidential data-ai public AI tools-la share pannaadheenga. Approved service use panninaalum data policy follow pannunga." },
            { text: "Chat history delete aagum-nu nambi full list upload pannunga", safe: false, explanation: "❌ Delete setting data processing/storage-ai guarantee-a control pannaadhu. Confidential details-ai upload pannadheenga." }
        ]
    },
    {
        prompt: "Weather app background-la always location permission kekkudhu. Neenga weather check pannumbodhu mattum location thevai. Endha setting best?",
        options: [
            { text: "Always allow pannunga; app easy-a work aagum", safe: false, explanation: "❌ Thevai illaadha background location tracking unga movement details-ai collect pannalaam." },
            { text: "Location access-ai 'while using' illa approximate location-a set pannunga; app-ku thevai illaina permission-a deny pannunga", safe: true, explanation: "✅ Correct! Minimum necessary access mattum allow pannunga; app settings-ai avvappodhu review pannunga." },
            { text: "Location use aagumbodhu phone-a airplane mode-la podunga", safe: false, explanation: "❌ Idhu thevaiyaana privacy control illa. App permission-ai direct-a limit pannunga." }
        ]
    },
    {
        prompt: "Oru shopping service data breach notice official app-la theriyudhu. Andha account password-ai vera sites-layum use pannirukkeenga. Enna seiveenga?",
        options: [
            { text: "Andha password-ai ella sites-layum ore maadhiri maathi continue pannunga", safe: false, explanation: "❌ Reused password leak aana matra accounts-um risk-la irukkum. Ovvoru account-kum unique password venum." },
            { text: "Official site/app-ai neradiya open panni unique password set pannunga; reuse pannina accounts-um maathi, MFA enable pannunga", safe: true, explanation: "✅ Correct! Breach alert link-ai click pannaama official channel-la login seithu affected accounts secure pannunga." },
            { text: "Breach notice varra email-ai delete pannitu password maathaama irunga", safe: false, explanation: "❌ Verified breach notice-ai ignore panna account risk-la irukkalaam. Official app/site-la alert-ai confirm seithu passwords maathunga." }
        ]
    },
    {
        prompt: "Photo share pannumbodhu adhil irukkura GPS metadata unga veettu location-ai reveal pannalaam. Public-a post panna munnaadi enna seiveenga?",
        options: [
            { text: "Original photo-ai appadiye public-a upload pannunga; image-la address theriyala", safe: false, explanation: "❌ Photo metadata-la location irukkalaam; image-la visible-a theriyala naalum data irukkalaam." },
            { text: "Location metadata remove pannunga, background-la address/identifying details irukka-nu check panni, thevaiyaana audience-kku mattum share pannunga", safe: true, explanation: "✅ Correct! Photo content-um hidden metadata-vum review seithu, personal details-ai limit pannunga." },
            { text: "Image file name maathina GPS metadata remove aagidum", safe: false, explanation: "❌ File name maatharadhu metadata-ai remove pannaadhu. Trusted tool/app-la metadata strip pannunga." }
        ]
    }
];

const deviceSecurityQuestions = [
    {
        prompt: "Unga phone bus-la tholainjuthu; screen lock irundhaalum banking/email apps login-la irukku. Mudhalil enna seiveenga?",
        options: [
            { text: "Phone thirumba kidaikkumnu kaathirundhu, yaaravadhu contact panna reply pannunga", safe: false, explanation: "❌ Delay pannina account misuse risk adhigamaagum. Trusted device moolama udane secure pannunga." },
            { text: "Trusted device-la official find-my-device service use panni lock/locate seithu, mobile operator-kitta SIM block pannitu bank/email sessions-ai secure pannunga", safe: true, explanation: "✅ Correct! Official recovery tools use pannunga; bank/operator-ai known official contact moolama notify pannunga." },
            { text: "Phone thirumba kidaikka message-la varra recovery link-la login pannunga", safe: false, explanation: "❌ Lost phone pathi varra unsolicited recovery link fake-a irukkalaam. Official device account/app-ai neradiya open pannunga." }
        ]
    },
    {
        prompt: "Office parking-la 'Payroll Data' nu label potta USB drive kidaikkudhu. Adhula owner contact irukkalaam. Enna seiveenga?",
        options: [
            { text: "Owner-ai kandupidikka office laptop-la plug panni files open pannunga", safe: false, explanation: "❌ Unknown USB malware install/run panna vaaippu irukku. Office device-ai risk-la vaikkaadheenga." },
            { text: "USB-ai plug pannaama, security/IT team-kitta hand over panni avanga process follow pannunga", safe: true, explanation: "✅ Correct! Unknown removable media-ai connect pannaama IT/security team-kku report pannunga." },
            { text: "Personal phone-la USB adapter use panni scan pannunga", safe: false, explanation: "❌ Personal phone-um risk-la vizhalaam. Unknown drive-ai endha device-layum connect pannaadheenga." }
        ]
    },
    {
        prompt: "Laptop files open aagala; screen-la files encrypted-nu message, payment pannina key tharuvoom-nu irukku. Unga next step enna?",
        options: [
            { text: "Message-la kudutha wallet-ku panam anuppi key vaangunga", safe: false, explanation: "❌ Panam anuppina files thirumba kidaikkum-nu guarantee illa; adhu attack-ai support pannalaam." },
            { text: "Device-ai Wi-Fi/network-lendhu disconnect panni, IT/security team-kku udane report seithu evidence-ai preserve pannunga", safe: true, explanation: "✅ Correct! Spread-a kuraikka network disconnect pannunga. Device-ai wipe/reinstall panna munnaadi security team guidance vaangunga." },
            { text: "Files sync aagattum-nu external drive connect panni backup edunga", safe: false, explanation: "❌ Infected device-lendhu backup drive-kum malware spread aagalaam. First disconnect seithu IT-kitta sollunga." }
        ]
    },
    {
        prompt: "Browser popup 'unga device infect aagiduchu' nu solli oru phone number-ku call pannavum, remote support app install pannavum solradhu. Enna seiveenga?",
        options: [
            { text: "Popup-la irukkura number-ku call panni remote access allow pannunga", safe: false, explanation: "❌ Fake security popups remote access vaangi data/panam thiruda muyarchikkalaam." },
            { text: "Popup-ai interact pannaama browser tab-a close pannitu, device-oda built-in security tool/update-ai official settings moolama check pannunga", safe: true, explanation: "✅ Correct! Popup phone number/app-ai nambaadheenga. Official security software moolama scan pannunga; problem thodarndha trusted support-kku sollunga." },
            { text: "Popup-ai screenshot eduthu social media-la share pannunga", safe: false, explanation: "❌ Popup-la personal details irukkalaam; share panna vendaam. Close seithu official security check pannunga." }
        ]
    },
    {
        prompt: "Text message-la 'phone update' nu solli website-lendhu Android APK download panna solradhu; official settings-la update notification illa. Enna seiveenga?",
        options: [
            { text: "APK install pannunga; latest update maadhiri theriyudhu", safe: false, explanation: "❌ Unknown website APK malware-a irukkalaam. Update-ai device settings/official app store moolama mattum install pannunga." },
            { text: "APK-ai download pannaama message-ai report seithu, Settings > System Update-la update-ai verify pannunga", safe: true, explanation: "✅ Correct! Device updates-ai built-in settings illa official store moolama install pannunga." },
            { text: "APK install pannitu udane uninstall pannunga", safe: false, explanation: "❌ Install pannumbodhe app data access/permissions edukkalaam. Download/install pannaadheenga." }
        ]
    },
    {
        prompt: "Public charging kiosk phone-la 'Trust this computer / allow data access?' nu popup kaattudhu. Battery charge panna mattum dhaan connect panneenga. Enna seiveenga?",
        options: [
            { text: "Allow pannunga; charge speed adhigamaagum", safe: false, explanation: "❌ Data access allow pannina connected device files/data communicate panna vaaippu irukku." },
            { text: "Data access-ai deny pannunga; mudinja own charger/power adapter illa data-blocking adapter use pannunga", safe: true, explanation: "✅ Correct! Charge panna data transfer permission thevai illa. Public port-la data access-ai allow pannaadheenga." },
            { text: "Popup-ai accept pannitu phone lock pannunga", safe: false, explanation: "❌ Lock screen mattum data connection permission-ai cancel pannaadhu. Deny pannunga." }
        ]
    },
    {
        prompt: "Account activity page-la neenga seyyadha sign-in kaattudhu. Phone-la notification vandhadhu; link-um irukku. Eppadi respond pannuveenga?",
        options: [
            { text: "Notification link-ai click panni password change pannunga", safe: false, explanation: "❌ Link fake-a irukkalaam. Service-oda official app/site-ai neradiya open pannunga." },
            { text: "Trusted device-la official app/site moolama password maathi, unknown sessions sign out seithu MFA enable panni support-kku report pannunga", safe: true, explanation: "✅ Correct! Account-ai trusted device-la secure seithu active sessions/recovery details review pannunga." },
            { text: "Pudhu sign-in vera country-la irukkaradhaal adhu VPN-nu ignore pannunga", safe: false, explanation: "❌ Neenga authorize pannaadha sign-in-ai verify pannaama ignore panna vendaam. Official account security settings check pannunga." }
        ]
    },
    {
        prompt: "Laptop backup drive eppovum laptop-kooda connect-a irukku; ransomware vandha backup-um encrypt aagalaam. Backup setup-ai eppadi improve pannuveenga?",
        options: [
            { text: "Backup-ai regular-a eduthu, mudinja encrypted offline copy illa version history irukkura trusted cloud copy maintain panni restore test pannunga", safe: true, explanation: "✅ Correct! Separate/offline backup-um restore test-um recovery-kku mukkiyam. Backup access-aiyum secure pannunga." },
            { text: "Same laptop-la innoru folder create panni adhai backup-nu use pannunga", safe: false, explanation: "❌ Laptop compromise aana same device-la irukkura copy-yum affect aagalaam. Separate backup maintain pannunga." },
            { text: "USB drive-la backup eduthu adhai eppovum connect-a vechukonga", safe: false, explanation: "❌ Constant-a connect-a irukkura backup ransomware-kku reach aagalaam. Backup mudinja disconnect/secure pannunga." }
        ]
    }
];

// ==========================================
// STATE & RANDOMIZER ENGINE
// ==========================================
const MAX_SCORE = 500;
let participantName = "Participant";
let chatScore = 0;
let pwdScore = 0;
let phishScore = 0;
let currentChatIndex = 0;
let currentPhishIndex = 0;
let pwdClaimed = false;
let certId = "";
let certificateDownloadUrl = "";
let aiCoachHistory = [];
let aiCoachPending = false;

let activeChatScenarios = [];
let activePhishingSites = [];
let activePwdChallenge = null;
const usedChatScenarios = new Set();
const usedPhishingSites = new Set();
const usedPasswordChallenges = new Set();
const privacyQuiz = {
    id: "privacy",
    bank: privacyQuestions,
    questions: [],
    usedQuestions: new Set(),
    index: 0,
    score: 0,
    nextTab: "device-security",
    nextLabel: "Adutha topic: Device Security ➡️"
};
const deviceQuiz = {
    id: "device",
    bank: deviceSecurityQuestions,
    questions: [],
    usedQuestions: new Set(),
    index: 0,
    score: 0,
    nextTab: "certificate-tab",
    nextLabel: "🏆 E-Certificate-a paarunga ➡️"
};

function getTotalScore() {
    return chatScore + pwdScore + phishScore + privacyQuiz.score + deviceQuiz.score;
}

function shuffleArray(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function drawQuestionsWithoutRepeat(bank, usedQuestions, count) {
    const remaining = shuffleArray(bank.filter(question => !usedQuestions.has(question)));
    let selected = remaining.slice(0, count);

    if (selected.length < count) {
        const nextCycle = shuffleArray(bank.filter(question => !selected.includes(question)));
        selected = selected.concat(nextCycle.slice(0, count - selected.length));
        usedQuestions.clear();
    }

    selected.forEach(question => usedQuestions.add(question));
    return selected;
}

function generateNewSessionQuestions() {
    // Draw from shuffled pools and repeat only after each pool is exhausted.
    activeChatScenarios = drawQuestionsWithoutRepeat(allChatScenarios, usedChatScenarios, 3).map(s => ({
        ...s,
        options: shuffleArray(s.options)
    }));

    activePhishingSites = drawQuestionsWithoutRepeat(allPhishingSites, usedPhishingSites, 3);

    activePwdChallenge = drawQuestionsWithoutRepeat(passwordChallenges, usedPasswordChallenges, 1)[0];
    document.getElementById('pwd-special-rule').innerText = `🎯 Innaikku challenge rule: ${activePwdChallenge.text}`;

    privacyQuiz.questions = drawQuestionsWithoutRepeat(privacyQuiz.bank, privacyQuiz.usedQuestions, 3);
    privacyQuiz.index = 0;
    deviceQuiz.questions = drawQuestionsWithoutRepeat(deviceQuiz.bank, deviceQuiz.usedQuestions, 3);
    deviceQuiz.index = 0;

    // Generate unique certificate ID
    const randNum = Math.floor(1000 + Math.random() * 9000);
    certId = `CS-2026-${randNum}`;
    document.getElementById('cert-id-val').innerText = certId;

    // Set formatted current date
    const today = new Date();
    const dateStr = today.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    document.getElementById('cert-date-val').innerText = dateStr;
}

// ==========================================
// PARTICIPANT NAME & CERTIFICATE SYNC
// ==========================================
function startChallenge() {
    const input = document.getElementById('participant-name-input').value.trim();
    participantName = input.length > 0 ? input : "Cyber Participant";
    syncParticipantName(participantName);
    updateAiCoachGreeting();
    document.getElementById('welcome-modal').classList.add('hidden');
}

function syncParticipantName(name) {
    const cleanName = name.trim().length > 0 ? name.trim() : "Cyber Participant";
    participantName = cleanName;
    document.getElementById('nav-user-name').innerText = cleanName;
    document.getElementById('cert-display-name').innerText = cleanName;
    document.getElementById('cert-name-edit').value = name;
}

// ==========================================
// NAVIGATION & SCOREBOARD
// ==========================================
function switchTab(tabId) {
    document.querySelectorAll('.module').forEach(m => m.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    const activeBtn = document.getElementById('tab-' + tabId);
    if (activeBtn) activeBtn.classList.add('active');
    updateScoreBoard();
}

function getRankTitle(total) {
    if (total >= 400) return "Cyber Guardian";
    if (total >= 250) return "Cyber Defender";
    if (total > 0) return "Cyber Explorer";
    return "Cyber Participant";
}

function updateScoreBoard() {
    const total = getTotalScore();
    const isWinner = total >= 200;
    document.getElementById('total-score').innerText = total;
    document.getElementById('cert-score-val').innerText = `${total} / ${MAX_SCORE}`;
    document.getElementById('cert-title').innerText = isWinner
        ? "WINNER CERTIFICATE"
        : "CERTIFICATE OF PARTICIPATION";
    const rank = getRankTitle(total);
    document.getElementById('cert-rank-val').innerText = rank;
    document.getElementById('cert-description').innerText = total >= 200
        ? "has achieved a score of 200 or more and earned this Winner Certificate."
        : "has participated in this cyber-safety awareness challenge.";

    const badge = document.getElementById('badge-status');
    if (total >= 400) {
        badge.innerText = "🛡️ Cyber Guardian";
        badge.className = "badge-unlocked";
    } else if (total >= 250) {
        badge.innerText = "⚡ Cyber Defender";
        badge.className = "badge-unlocked";
    } else {
        badge.innerText = "🔒 Rookie";
        badge.className = "badge-locked";
    }
}

function setCertificateStatus(message, isError) {
    const status = document.getElementById('certificate-status');
    status.textContent = message;
    status.classList.toggle('error', Boolean(isError));
}

function getAiCoachFirstName() {
    return participantName.trim().split(/\s+/)[0].slice(0, 40) || "there";
}

function updateAiCoachGreeting() {
    const greeting = document.getElementById('ai-coach-greeting');
    if (greeting) {
        greeting.textContent = `Vanakkam ${getAiCoachFirstName()}! Ask me about scams, privacy, passwords, account recovery, or device safety.`;
    }
}

function appendAiCoachMessage(role, text, isError) {
    const message = document.createElement('article');
    message.className = `ai-coach-message ${role}${isError ? ' error' : ''}`;
    const speaker = document.createElement('strong');
    speaker.textContent = role === 'user' ? 'You' : 'Byte';
    const content = document.createElement('p');
    content.textContent = text;
    message.append(speaker, content);

    const messages = document.getElementById('ai-coach-messages');
    messages.appendChild(message);
    messages.scrollTop = messages.scrollHeight;
    return message;
}

function setAiCoachOpen(isOpen) {
    const panel = document.getElementById('ai-coach-panel');
    const toggle = document.getElementById('ai-coach-toggle');
    panel.classList.toggle('hidden', !isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) {
        document.getElementById('ai-coach-input').focus();
    } else {
        toggle.focus();
    }
}

function clearAiCoachConversation() {
    if (aiCoachPending) return;
    aiCoachHistory = [];
    const messages = document.getElementById('ai-coach-messages');
    messages.replaceChildren();

    const greeting = document.createElement('article');
    greeting.className = 'ai-coach-message assistant';
    const speaker = document.createElement('strong');
    speaker.textContent = 'Byte';
    const content = document.createElement('p');
    content.id = 'ai-coach-greeting';
    greeting.append(speaker, content);
    messages.appendChild(greeting);
    updateAiCoachGreeting();
}

function initializeAiCoach() {
    document.getElementById('ai-coach-toggle').addEventListener('click', () => {
        const isOpen = document.getElementById('ai-coach-panel').classList.contains('hidden');
        setAiCoachOpen(isOpen);
    });
    document.getElementById('ai-coach-close').addEventListener('click', () => setAiCoachOpen(false));
    document.getElementById('ai-coach-clear').addEventListener('click', clearAiCoachConversation);
    document.getElementById('ai-coach-form').addEventListener('submit', sendAiCoachMessage);
    document.querySelectorAll('[data-coach-prompt]').forEach(button => {
        button.addEventListener('click', () => {
            const input = document.getElementById('ai-coach-input');
            input.value = button.dataset.coachPrompt;
            input.focus();
        });
    });
    updateAiCoachGreeting();
}

function getAiCoachRequestHistory() {
    let messages = aiCoachHistory.slice(-8);
    if (messages[0].role === "assistant") messages = messages.slice(1);

    while (
        messages.length > 1 &&
        messages.reduce((total, message) => total + message.content.length, 0) > 5000
    ) {
        messages = messages.slice(2);
    }
    return messages;
}

async function sendAiCoachMessage(event) {
    event.preventDefault();
    if (aiCoachPending) return;

    const input = document.getElementById('ai-coach-input');
    const question = input.value.trim();
    if (!question) return;

    input.value = "";
    aiCoachHistory.push({ role: "user", content: question });
    appendAiCoachMessage('user', question, false);

    const sendButton = document.getElementById('ai-coach-send');
    sendButton.disabled = true;
    sendButton.textContent = "Thinking...";
    aiCoachPending = true;
    const pendingMessage = appendAiCoachMessage('assistant', "Byte is checking its cyber notes...", false);
    const messages = getAiCoachRequestHistory();

    try {
        const response = await fetch('/api/cyber-coach', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                messages,
                profile: {
                    name: getAiCoachFirstName(),
                    score: getTotalScore()
                }
            })
        });
        const responseText = await response.text();
        let result;
        try {
            result = JSON.parse(responseText);
        } catch (error) {
            throw new Error("The AI backend returned an unreadable response. Check the Vercel deployment and try again.");
        }
        if (!response.ok) {
            throw new Error(result.error || "The AI coach could not answer. Please try again.");
        }
        if (typeof result.answer !== "string" || !result.answer.trim()) {
            throw new Error("The AI coach returned an empty answer. Please try another question.");
        }

        const answer = result.answer.trim();
        pendingMessage.querySelector('p').textContent = answer;
        aiCoachHistory.push({ role: "assistant", content: answer.slice(0, 3000) });
        aiCoachHistory = aiCoachHistory.slice(-8);
    } catch (error) {
        aiCoachHistory.pop();
        pendingMessage.classList.add('error');
        pendingMessage.querySelector('p').textContent = error instanceof TypeError
            ? "Cannot reach the AI backend. Check the Vercel deployment and try again."
            : error.message;
        console.error("CyberShield AI coach request failed.", error.message);
    } finally {
        aiCoachPending = false;
        sendButton.disabled = false;
        sendButton.textContent = "Send ➤";
        input.focus();
    }
}

const cyberJokes = [
    "Phishing email-ku meen pudikka varala; unga details dhaan venum. Bait-a click pannaadheenga!",
    "Password romba simple-a irundhadha? Hacker-kku adhu password illa, welcome mat!",
    "Firewall-ku promotion yen? Bad vibes ellam block panniduchu!",
    "QR code map eduthuttu yen pochu? Ellarum 'indha link enga pogudhu?' nu kettaanga!",
    "MFA dance class-ku pona, ovvoru login-kum oru extra step!",
    "OTP romba secretive. Adha share panna sonna udane, 'one-time goodbye!' sollidum!"
];
let lastCyberJokeIndex = -1;

function setCyberBuddyMessage(message) {
    document.getElementById('cyber-buddy-message').innerText = message;
}

function tellCyberJoke() {
    let jokeIndex = Math.floor(Math.random() * cyberJokes.length);
    if (cyberJokes.length > 1 && jokeIndex === lastCyberJokeIndex) {
        jokeIndex = (jokeIndex + 1) % cyberJokes.length;
    }
    lastCyberJokeIndex = jokeIndex;
    setCyberBuddyMessage(cyberJokes[jokeIndex]);
}

function addCyberBuddyReaction(container, isCorrect) {
    const reactions = isCorrect
        ? [
            "Scammer got ghosted. Semma catch!",
            "Nice spotting! Byte-oda circuits victory dance aadudhu.",
            "Fake mustache keezha vizhundhudhu. Nalla kandupidicheenga!",
            "Security ninja level unlocked. Cape optional!"
        ]
        : [
            "Sneaky trap! Practice-la dhaan ippadi kandupidikka kathukkarom.",
            "Parava illa; idhu practice round. Clues-a paarthu next one-la comeback pannunga!",
            "Byte-kooda sila neram suspicious links-a double-check pannum. Explanation-a gavaninga!"
        ];
    const message = reactions[Math.floor(Math.random() * reactions.length)];
    const reaction = document.createElement('p');
    reaction.className = 'buddy-reaction';
    reaction.innerText = `🤖 Byte: ${message}`;
    container.appendChild(reaction);
    setCyberBuddyMessage(message);
}

// ==========================================
// MODULE 1: SCAM CHAT SIMULATOR
// ==========================================
function loadChatScenario() {
    const scenario = activeChatScenarios[currentChatIndex];
    document.getElementById('sender-name').innerText = scenario.sender;
    document.getElementById('scenario-counter').innerText = `Message ${currentChatIndex + 1} / ${activeChatScenarios.length}`;

    const chatBox = document.getElementById('chat-box');
    chatBox.innerHTML = `<div class="msg incoming">${scenario.message}</div>`;

    const optionsBox = document.getElementById('chat-options');
    optionsBox.innerHTML = "";
    document.getElementById('chat-feedback').classList.add('hidden');

    scenario.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = opt.text;
        btn.onclick = () => handleChatChoice(opt);
        optionsBox.appendChild(btn);
    });
}

function handleChatChoice(option) {
    const chatBox = document.getElementById('chat-box');
    chatBox.innerHTML += `<div class="msg outgoing">${option.text}</div>`;

    const feedback = document.getElementById('chat-feedback');
    feedback.classList.remove('hidden', 'correct', 'wrong');
    feedback.classList.add(option.safe ? 'correct' : 'wrong');
    feedback.innerHTML = `<p>${option.explanation}</p>`;
    addCyberBuddyReaction(feedback, option.safe);

    if (option.safe) {
        chatScore = Math.min(100, chatScore + 34);
        if (chatScore === 102) chatScore = 100;
        updateScoreBoard();
    }

    const optionsBox = document.getElementById('chat-options');
    optionsBox.innerHTML = "";

    if (currentChatIndex < activeChatScenarios.length - 1) {
        const nextBtn = document.createElement('button');
        nextBtn.className = 'action-btn';
        nextBtn.innerText = "Adutha message ➡️";
        nextBtn.onclick = () => {
            currentChatIndex++;
            loadChatScenario();
        };
        optionsBox.appendChild(nextBtn);
    } else {
        optionsBox.innerHTML = `<button class="action-btn" onclick="switchTab('password-cracker')">✅ Mudichachu! Password test-kku ponga ➡️</button>`;
    }
}

// ==========================================
// MODULE 2: PASSWORD HACKER ANALYZER
// ==========================================
function togglePasswordVisibility() {
    const inp = document.getElementById('password-input');
    inp.type = inp.type === 'password' ? 'text' : 'password';
}

function analyzePassword() {
    const pwd = document.getElementById('password-input').value;
    const hasLength = pwd.length >= 12;
    const hasUpper = /[A-Z]/.test(pwd) && /[a-z]/.test(pwd);
    const hasNumber = /[0-9]/.test(pwd);
    const hasSymbol = /[^A-Za-z0-9]/.test(pwd);
    const hasCustom = activePwdChallenge ? activePwdChallenge.check(pwd) : true;

    document.getElementById('chk-length').innerText = (hasLength ? "✅" : "❌") + " Kuraindhadhu 12 characters";
    document.getElementById('chk-upper').innerText = (hasUpper ? "✅" : "❌") + " Capital & small letters";
    document.getElementById('chk-number').innerText = (hasNumber ? "✅" : "❌") + " Numbers (0-9)";
    document.getElementById('chk-symbol').innerText = (hasSymbol ? "✅" : "❌") + " Special symbols (@, #, $, !)";
    document.getElementById('chk-custom').innerText = (hasCustom ? "✅" : "❌") + " " + activePwdChallenge.text;

    let passed = [hasLength, hasUpper, hasNumber, hasSymbol, hasCustom].filter(Boolean).length;
    const bar = document.getElementById('strength-bar');
    const timeEl = document.getElementById('crack-time');
    const labelEl = document.getElementById('strength-label');
    const claimBtn = document.getElementById('claim-pwd-pts');

    if (pwd.length === 0) {
        bar.style.width = "5%";
        bar.style.background = "#ff3b5c";
        timeEl.innerText = "Udane";
        labelEl.innerText = "Kaaliga irukku";
        claimBtn.disabled = true;
    } else if (passed <= 2 || pwd.length < 8) {
        bar.style.width = "25%";
        bar.style.background = "#ff3b5c";
        timeEl.innerText = "0.2 Seconds";
        labelEl.innerText = "Romba weak";
        claimBtn.disabled = true;
    } else if (passed === 3) {
        bar.style.width = "55%";
        bar.style.background = "#ffab00";
        timeEl.innerText = "4 Minutes";
        labelEl.innerText = "Paravaayillai";
        claimBtn.disabled = true;
    } else if (passed === 4) {
        bar.style.width = "80%";
        bar.style.background = "#00f0ff";
        timeEl.innerText = "6 Months";
        labelEl.innerText = "Strong (rule meet aachu!)";
        claimBtn.disabled = true;
    } else {
        bar.style.width = "100%";
        bar.style.background = "#00e676";
        timeEl.innerText = "4,500+ Years";
        labelEl.innerText = "Break panna romba kashtam!";
        if (!pwdClaimed) claimBtn.disabled = false;
    }
}

function claimPasswordPoints() {
    if (!pwdClaimed) {
        pwdScore = 100;
        pwdClaimed = true;
        updateScoreBoard();
        setCyberBuddyMessage("Password boss level clear! Byte is impressed—and still won't ask for your real password.");
        const btn = document.getElementById('claim-pwd-pts');
        btn.innerText = "✅ +100 points kidaichadhu! Tab 3-kku ponga";
        btn.disabled = true;
    }
}

// ==========================================
// MODULE 3: PHISHING SPOTTER
// ==========================================
function loadPhishingSite() {
    const site = activePhishingSites[currentPhishIndex];
    document.getElementById('lock-icon').innerText = site.secure ? "🔒" : "🔓";
    document.getElementById('url-text').innerText = site.url;
    document.getElementById('browser-content').innerHTML = `
        <small style="color:#64748b;">Website ${currentPhishIndex + 1} / ${activePhishingSites.length} • ${site.title}</small>
        <div style="margin-top:1rem;">${site.body}</div>
    `;
    document.getElementById('phish-feedback').classList.add('hidden');
    document.getElementById('phish-controls').style.display = 'flex';
}

function checkPhishing(userSaysGenuine) {
    const site = activePhishingSites[currentPhishIndex];
    const isCorrect = (userSaysGenuine === site.isGenuine);
    const feedback = document.getElementById('phish-feedback');

    document.getElementById('phish-controls').style.display = 'none';
    feedback.classList.remove('hidden', 'correct', 'wrong');
    feedback.classList.add(isCorrect ? 'correct' : 'wrong');
    feedback.innerHTML = `<p>${site.reason}</p>`;
    addCyberBuddyReaction(feedback, isCorrect);

    if (isCorrect) {
        phishScore = Math.min(100, phishScore + 34);
        if (phishScore === 102) phishScore = 100;
        updateScoreBoard();
    }

    if (currentPhishIndex < activePhishingSites.length - 1) {
        feedback.innerHTML += `<button class="action-btn" style="margin-top:0.8rem;" onclick="nextPhishSite()">Adutha website ➡️</button>`;
    } else {
        feedback.innerHTML += `<button class="action-btn" style="margin-top:0.8rem;" onclick="switchTab('privacy-awareness')">Adutha topic: Privacy & Data ➡️</button>`;
    }
}

function nextPhishSite() {
    currentPhishIndex++;
    loadPhishingSite();
}

function loadAwarenessQuestion(topic) {
    const question = topic.questions[topic.index];
    document.getElementById(`${topic.id}-counter`).innerText = `Question ${topic.index + 1} / ${topic.questions.length}`;
    document.getElementById(`${topic.id}-question`).innerText = question.prompt;

    const optionsBox = document.getElementById(`${topic.id}-options`);
    optionsBox.replaceChildren();
    document.getElementById(`${topic.id}-feedback`).classList.add('hidden');

    question.options.forEach(option => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.innerText = option.text;
        button.onclick = () => handleAwarenessChoice(topic, option);
        optionsBox.appendChild(button);
    });
}

function handleAwarenessChoice(topic, option) {
    const feedback = document.getElementById(`${topic.id}-feedback`);
    feedback.classList.remove('hidden', 'correct', 'wrong');
    feedback.classList.add(option.safe ? 'correct' : 'wrong');
    const explanation = document.createElement('p');
    explanation.innerText = option.explanation;
    feedback.replaceChildren(explanation);
    addCyberBuddyReaction(feedback, option.safe);

    if (option.safe) {
        topic.score = Math.min(100, topic.score + 34);
        updateScoreBoard();
    }

    const optionsBox = document.getElementById(`${topic.id}-options`);
    optionsBox.replaceChildren();
    const nextButton = document.createElement('button');
    nextButton.className = 'action-btn';

    if (topic.index < topic.questions.length - 1) {
        nextButton.innerText = "Adutha kelvi ➡️";
        nextButton.onclick = () => {
            topic.index++;
            loadAwarenessQuestion(topic);
        };
    } else {
        nextButton.innerText = topic.nextLabel;
        nextButton.onclick = () => switchTab(topic.nextTab);
    }

    optionsBox.appendChild(nextButton);
}

// ==========================================
// DOWNLOADABLE PNG E-CERTIFICATE GENERATOR
// ==========================================
function downloadCertificate() {
    const canvas = document.getElementById('cert-canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) {
        setCertificateStatus("This browser could not prepare the certificate image.", true);
        return;
    }

    const certificateLogos = [
        document.getElementById('cert-logo'),
        document.getElementById('cert-csai-logo'),
        document.getElementById('cert-cbi-logo')
    ];
    if (certificateLogos.some(logo => !logo.complete || !logo.naturalWidth)) {
        setCertificateStatus("A certificate logo has not loaded. Reload the page and try again.", true);
        return;
    }

    const total = getTotalScore();
    const isWinner = total >= 200;
    const rank = getRankTitle(total);
    const dateStr = document.getElementById('cert-date-val').innerText;
    const certificateTitle = isWinner
        ? "WINNER CERTIFICATE"
        : "CERTIFICATE OF PARTICIPATION";
    const certificateDescription = isWinner
        ? [
            "has achieved a score of 200 or more and earned this Winner Certificate."
        ]
        : [
            "has participated in this cyber-safety awareness challenge."
        ];

    ctx.fillStyle = '#fffdf7';
    ctx.fillRect(0, 0, 1200, 850);

    const borderGradient = ctx.createLinearGradient(0, 0, 1200, 850);
    borderGradient.addColorStop(0, '#a87525');
    borderGradient.addColorStop(0.5, '#f4df9b');
    borderGradient.addColorStop(1, '#a87525');
    ctx.fillStyle = borderGradient;
    ctx.fillRect(24, 24, 1152, 802);
    ctx.fillStyle = '#fffdf7';
    ctx.fillRect(43, 43, 1114, 764);
    ctx.strokeStyle = '#cfad5f';
    ctx.lineWidth = 2;
    ctx.strokeRect(49, 49, 1102, 752);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#805c1e';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText('CYBERSHIELD AWARENESS INITIATIVE', 600, 112);

    ctx.fillStyle = '#173450';
    ctx.font = 'bold 46px Georgia, serif';
    ctx.fillText(certificateTitle, 600, 190);

    ctx.fillStyle = '#475569';
    ctx.font = 'italic 24px sans-serif';
    ctx.fillText('This certifies that', 600, 250);

    ctx.fillStyle = '#173450';
    ctx.font = 'bold 52px sans-serif';
    ctx.fillText(participantName, 600, 325);

    ctx.strokeStyle = '#c79a43';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(300, 345);
    ctx.lineTo(900, 345);
    ctx.stroke();

    ctx.fillStyle = '#334155';
    ctx.font = '22px sans-serif';
    ctx.fillText(certificateDescription[0], 600, 390);
    ctx.fillStyle = '#173450';
    ctx.font = 'bold 25px sans-serif';
    ctx.fillText('CyberShield Interactive Cyber Security Simulation', 600, 438);

    const boxes = [
        { label: 'SAFETY SCORE', val: `${total} / ${MAX_SCORE}`, x: 240 },
        { label: 'RANK ACHIEVED', val: rank, x: 600 },
        { label: 'DATE ISSUED', val: dateStr, x: 960 }
    ];

    boxes.forEach(b => {
        ctx.fillStyle = '#fffaf0';
        ctx.fillRect(b.x - 135, 490, 270, 90);
        ctx.strokeStyle = '#d9c58f';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(b.x - 135, 490, 270, 90);

        ctx.fillStyle = '#64748b';
        ctx.font = 'bold 15px monospace';
        ctx.fillText(b.label, b.x, 525);

        ctx.fillStyle = '#805c1e';
        ctx.font = 'bold 24px monospace';
        ctx.fillText(b.val, b.x, 558);
    });

    ctx.fillStyle = '#173450';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('Yogapriyan', 240, 690);
    ctx.fillStyle = '#64748b';
    ctx.font = '16px sans-serif';
    ctx.fillText('Certificate Issuer', 240, 718);

    certificateLogos.forEach((logo, index) => {
        const slotWidth = 48;
        const slotHeight = 44;
        const scale = Math.min(slotWidth / logo.naturalWidth, slotHeight / logo.naturalHeight);
        const width = logo.naturalWidth * scale;
        const height = logo.naturalHeight * scale;
        const x = 522 + index * 54 + (slotWidth - width) / 2;
        const y = 676 + (slotHeight - height) / 2;
        ctx.drawImage(logo, x, y, width, height);
    });

    ctx.fillStyle = '#173450';
    ctx.font = 'bold 20px monospace';
    ctx.fillText(certId, 960, 690);
    ctx.fillStyle = '#64748b';
    ctx.font = '16px sans-serif';
    ctx.fillText('Certificate ID', 960, 718);

    const safeFileName = participantName.replace(/[^a-z0-9]/gi, '_');
    const fileName = `CyberShield_Certificate_${safeFileName}.png`;
    let imageDataUrl;

    try {
        imageDataUrl = canvas.toDataURL('image/png');
    } catch (error) {
        const message = error.name === 'SecurityError'
            ? "The browser blocked image export. Open the site through localhost or its Vercel URL, not a file:// link."
            : `Could not create the certificate image: ${error.message}`;
        setCertificateStatus(message, true);
        return;
    }

    const base64Data = imageDataUrl.split(',')[1];
    if (!base64Data) {
        setCertificateStatus("The certificate image could not be converted into a downloadable file.", true);
        return;
    }

    let downloadUrl;
    try {
        const binaryData = atob(base64Data);
        const imageBytes = new Uint8Array(binaryData.length);
        for (let index = 0; index < binaryData.length; index++) {
            imageBytes[index] = binaryData.charCodeAt(index);
        }
        downloadUrl = URL.createObjectURL(new Blob([imageBytes], { type: 'image/png' }));
    } catch (error) {
        setCertificateStatus(`Could not prepare the certificate download: ${error.message}`, true);
        return;
    }

    if (certificateDownloadUrl) {
        URL.revokeObjectURL(certificateDownloadUrl);
    }
    certificateDownloadUrl = downloadUrl;

    const link = document.createElement('a');
    link.download = fileName;
    link.href = certificateDownloadUrl;
    link.textContent = "Download certificate";

    const status = document.getElementById('certificate-status');
    status.classList.remove('error');
    status.replaceChildren(
        document.createTextNode("If no download appeared, use "),
        link,
        document.createTextNode(".")
    );

    try {
        link.click();
    } catch (error) {
        status.classList.add('error');
        status.replaceChildren(
            document.createTextNode(`The browser could not start the download: ${error.message} `),
            link
        );
    }
}

// ==========================================
// RESET WITH FRESH RANDOM QUESTIONS
// ==========================================
function resetAll() {
    chatScore = 0;
    pwdScore = 0;
    phishScore = 0;
    privacyQuiz.score = 0;
    deviceQuiz.score = 0;
    currentChatIndex = 0;
    currentPhishIndex = 0;
    pwdClaimed = false;

    document.getElementById('password-input').value = "";
    const claimBtn = document.getElementById('claim-pwd-pts');
    claimBtn.innerText = "+100 safety points claim pannunga";
    claimBtn.disabled = true;

    generateNewSessionQuestions();
    analyzePassword();
    loadChatScenario();
    loadPhishingSite();
    loadAwarenessQuestion(privacyQuiz);
    loadAwarenessQuestion(deviceQuiz);
    updateScoreBoard();
    switchTab('scam-chat');
}

// Initialize App on Load
window.onload = () => {
    generateNewSessionQuestions();
    loadChatScenario();
    loadPhishingSite();
    loadAwarenessQuestion(privacyQuiz);
    loadAwarenessQuestion(deviceQuiz);
    updateScoreBoard();
    initializeAiCoach();
};
