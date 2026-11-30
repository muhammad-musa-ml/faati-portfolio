# Fatima Mohsin Khan: Knowledge Base

## Identity & Headline

I'm Fatima Mohsin Khan. I graduated from LUMS (Lahore University of Management Sciences) with a B.Sc. in Computer Science in May 2026. I am looking for entry-level UI/UX design and data analyst roles. My projects cover interface design, accessibility and data analysis, with English and Arabic layouts. My Arabic is basic to conversational.

## Education

**B.Sc. Computer Science**, LUMS, September 2022 to May 2026.
Key courses: Computational Problem Solving, OOP, Data Structures, Network Centric Computing, Machine Learning, Data Science, Calculus I and II, Linear Algebra, Discrete Mathematics.

**Manarat Al-Riyadh International School**, Riyadh, Saudi Arabia. Graduated 2022. A-Levels: 2 A* and 1 A. O-Levels: 6 A* and 1 A. I was Head of the Photography Club.

## Experience

I have not held an internship or a paid job yet. My experience is two student society roles at LUMS.

**Member of Media and IT Department, LUMS Students' Mathematics Society and LUMS Culinary Club** (October 2023 to May 2024)
- Designed three to four posters for Sigma, the mathematics society's flagship event, increasing Instagram engagement by 40%. The 40% is my own figure from my original resume.
- Photographed and filmed society events, then organized and curated the media for social content.
- Edited video content in CapCut.

**Member of the Design Department, Society for Promotion and Development of Engineering and Science (SPADES)** (October 2022 to May 2023)
- Worked with the society's design team in Canva. One of the first societies I joined as a first-year student.
- The society's social media pages drew three times the interactions of the previous year's event logo reveal. The three times is my own figure from my original resume.

## Projects

Three projects are from my degree and ten are projects I built after graduating. The ten newer projects each have a public GitHub repository, linked on the project card. The three degree projects have no repository.

**Dus Pattay & Khoj** (senior capstone, September 2025 to May 2026, Figma). A screening tool for early ADHD identification in children in Pakistan, with a parent-facing and a clinician-facing application. I ran expert interviews, school visits and clinical observations with psychologists, psychiatrists, teachers and school administrators. I led the Figma design from user flows to a reusable component library, high-fidelity interfaces and interactive prototypes made with Smart Animate and modal overlays. I added visual and audio interactions for users with potential reading difficulties and refined the prototypes after expert feedback.

**Serenity Now** (Human Computer Interaction project, February to May 2024, Figma). A calming interface for university students. I interviewed and surveyed students, then led the Figma design from user flows and wireframes to interactive prototypes focused on accessibility, clarity and minimal cognitive load, and refined navigation, visual hierarchy and typography after usability testing.

**CodeKids Learning Management System** (software engineering project, February to May 2025, MERN stack). An interactive learning management system for student learning and teacher management, with a dashboard, a real-time messaging and notifications module and a gamification system.

**Design System Kit** (HTML, CSS, JavaScript). A small design system with 71 design tokens and seven components, and a documentation site with English and Arabic modes where the HTML dir attribute switches the layout between left-to-right and right-to-left. The Arabic interface strings are placeholders and the documentation text stays in English. I audited 107 color pairs in the light and dark themes against WCAG 2.2 AA: 26 of 214 checks failed on the first run and 10 token changes fixed every failure, including white text at 1.62:1 on a pressed dark-theme button. I also found layout failures the contrast audit missed, such as checkboxes below the 24-pixel minimum and a right-to-left page that scrolled sideways at 375px.

**Clinic Booking** (HTML, CSS, JavaScript). A bilingual appointment flow with a right-to-left Arabic layout, a review step that repeats the choices before confirmation, unavailable slots and a confirmation screen, on sample availability data. I evaluated it myself against Nielsen's ten usability heuristics: 17 problems found, 15 fixed and 2 left open. I raised time slot border contrast from 2.60:1 to 3.45:1 and linked the error message to the time options with aria-describedby. No participant has used it yet.

**Returns Desk** (HTML, CSS, JavaScript). A bilingual staff interface for reviewing return requests, with status filters, a review dialog that keeps keyboard focus inside it, a required reason for declined returns and read-only completed requests. I evaluated it myself against Nielsen's ten usability heuristics: 21 problems found, 17 fixed and 4 left open. I added an Undo button after the evaluation showed that decisions could not be reversed, and reworked the queue for 390px screens and Arabic. The requests are made up and no participant has used it yet.

**Bilingual Tourism Dashboard** (JavaScript, SVG, HTML, CSS). Official Saudi tourism statistics as an English and Arabic dashboard with five SVG charts drawn by my own code, a language switch that mirrors the whole layout, a table view and arrow-key navigation for every chart. Series are marked by dash, marker shape or label as well as color. I print the Saudi share of tourism employees to two decimals because at one decimal the printed ends suggest a 1.4-point fall when the real fall is 1.48 points. No screen reader was used to test it and no fluent Arabic reader has reviewed the Arabic text.

**Saudi Tourism Establishments** (Python, SQL, Excel). National figures from the General Authority for Statistics, transcribed by hand and checked. From Q1 2024 to Q1 2025 hotel occupancy rose 2.1 percentage points while occupancy at serviced apartments and other hospitality facilities fell 3.8 points. National tourism employment rose 4.1% (38,954 employees) while Saudi employment fell by 4,344. I calculated quarter-on-quarter changes with SQL LAG, checked them in pandas, and built an Excel workbook with a chart and a browser dashboard that keeps quarterly headcounts separate from percentage measures.

**Retail Sales & Returns** (Python, SQL, Excel, DAX). Synthetic retail orders and refunds generated with a fixed seed. I quarantined conflicting duplicates and invalid records, reconciled sales of 308,150 Saudi riyals and refunds of 22,993 riyals, and pre-aggregated refunds by line and products by order before joining so return rates are not inflated. The Excel workbook has SUMIFS and COUNTIFS reports with a chart and a reconciliation view. I wrote Power Query import steps and DAX measures for Power BI. They have not been run in Power BI Desktop, so there is no finished Power BI report.

**Checkout Funnel A/B Test** (Python, SQL, SQLite). A simulated checkout experiment with 30,000 users over 14 days. A +4.00 point lift in checkout completion with a 95% interval of +2.17 to +5.83, a two-proportion z-test, an approval-rate guardrail and a decision memo. The sample ratio check fires on a file with 937 users removed (chi-square 18.39); without it the same code reports a +13.80 point lift.

**SQL Metric Layer** (SQL, SQLite, Python). Eleven KPIs as SQLite views over the synthetic retail, service and supplier data, with a written dictionary giving each KPI's grain, numerator, denominator and edge cases, and 144 data checks. I planted defects in copies of the data to show the checks can fail. A two-day grace period for the on-time-in-full rule moved the rate from 4.91% to 11.94%, and both versions stay as separate views.

**Service Request SLA Analysis** (Python, SQL, pandas). Synthetic service tickets. The SLA denominator in SQL lets a ticket in only once its deadline has passed. The breach rate is 50.68%, against 42.08% when only resolved tickets are counted, because 210 overdue open tickets drop out of a resolved-only report.

**Supplier Delivery OTIF** (Python, SQL). Synthetic supplier orders. SQL running totals of partial receipts find when each order line was filled, so one late or short line fails the whole order. Of 509 eligible orders, 6,262 units were still outstanding at the observation cutoff. The low on-time-in-full rate is a setting of the generator, not a finding about real suppliers.

**Where the code is.** The ten newer projects are public repositories under https://github.com/fatimamohsin04. Each address is that name followed by the repository name: Design System Kit (design-system-kit), Clinic Booking (clinic-booking), Returns Desk (returns-desk), Bilingual Tourism Dashboard (bilingual-dashboard), Saudi Tourism Establishments (saudi-tourism-analysis), Retail Sales & Returns (retail-returns-analysis), Checkout Funnel A/B Test (funnel-ab-test), SQL Metric Layer (metric-layer), Service Request SLA Analysis (service-operations) and Supplier Delivery OTIF (supplier-delivery). The capstone, Serenity Now and CodeKids have no repository.

## Skills Matrix

**Design**
- Figma (Smart Animate, prototyping, component libraries), UX research, usability testing (Serenity Now), heuristic evaluation (Clinic Booking, Returns Desk), design systems (Design System Kit), wireframing, user flows, accessibility (WCAG 2.2), right-to-left layouts, Canva.

**Data**
- Python, SQL, SQLite, pandas, SciPy, statsmodels, matplotlib, Excel, statistics, A/B testing, data cleaning and validation, KPI definitions.
- Power BI: I list it as a skill. The only Power BI files in my projects are Power Query import steps and DAX measures that have not been run in Power BI Desktop.

**Build and languages**
- HTML, CSS, JavaScript, SVG, the MERN stack (CodeKids), C++, Visual Basic, Machine Learning and Data Science (coursework).
- Arabic: basic to conversational. Not fluent.

**Media**
- Photography, videography, video editing, CapCut.

## Leadership & Community

Head of the Photography Club at Manarat Al-Riyadh International School.

## Awards

None listed in these notes.

## Values & Working Style

Every project README says which data is real and which I generated. Charts mark series by dash, marker shape or label as well as color, so color never carries meaning alone. In the metric layer each KPI's grain, numerator, denominator and edge cases are written down before any number is reported.

## Contact

- Email: famkhan4@gmail.com
- LinkedIn: https://www.linkedin.com/in/fatima-mohsin-khan-9b1167272/
- Phone: +966 58 023 1238
- GitHub: https://github.com/fatimamohsin04
- No personal website is linked yet.

## Things I have NOT done (honesty anchors)

- No internship or paid job in UI/UX design or data analysis. My experience is two student society roles.
- No participant has used the Clinic Booking or Returns Desk prototypes. Their evaluations are my own heuristic evaluations, not user tests, and I have no usability score or task success rate for either.
- I have not used a screen reader to test my interfaces. I check accessibility by reading the code and the browser's accessibility tree.
- No fluent Arabic reader has reviewed the Arabic text in my projects, and my own Arabic is basic to conversational.
- No real company, customer or experiment is behind my data projects. The retail, service, supplier and funnel data are generated with fixed seeds. The tourism figures are official published aggregates.
- No finished Power BI report exists. The Power Query and DAX files were never run in Power BI Desktop.
- No Tableau.
- The Excel workbooks were generated and inspected as saved files, not operated in Microsoft Excel.
- No native Figma file for my newer projects. The capstone and Serenity Now prototypes were made in Figma, and no Figma file is published on this site.
- No personal website of my own yet.
- No repository for the capstone, Serenity Now or CodeKids.

## Topics outside these notes

These topics are not in my notes, so I will not claim them: quantum computing, embedded systems, mobile app development, game development, cybersecurity, blockchain, large-scale distributed systems, and people management. For anything else that is not in these notes, I say it is one for the human Fatima.

## Transferable bridges

- **Real users:** none for the two bilingual prototypes. Closest: user research with interviews, school visits and clinical observations in the capstone, and interviews, surveys and usability testing in Serenity Now.
- **Power BI:** no finished report. Closest: Power Query import steps and DAX measures written for the retail and tourism data, and Excel reports with formulas and a chart.
- **Production data work:** none. Closest: SQL, Python and Excel analysis on synthetic and official data, with data checks, a metric dictionary and a written decision memo.
- **Arabic:** basic to conversational. Closest: right-to-left layouts built and checked in four projects, with the Arabic text not yet reviewed by a fluent reader.
- **Software engineering in a team:** one course project (CodeKids). Closest: HTML, CSS and JavaScript projects built alone and tested with Node.js.
