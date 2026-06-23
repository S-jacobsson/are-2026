import Image from "next/image";

const quickFacts = [
  { value: "Sept 7-11", label: "Yearly conference in Åre" },
  { value: "Night train", label: "Stockholm to Åre, 22:40-07:59" },
  { value: "Brunkulla", label: "Apartments at Årevägen 150" },
  { value: "Sandra", label: "Reach out with questions" },
];

const travelToAre = [
  { route: "Gothenburg - Stockholm Station", time: "18:11-21:43" },
  { route: "Örebro - Stockholm", time: "TBA" },
  { route: "Stockholm - Åre", time: "22:40-07:59" },
];

const travelNotes = [
  "Platform and carriage numbers will be shared closer to departure.",
  "Sleeping compartments have four people in each compartment.",
  "Each compartment group buys breakfast before the trip. Budget: 450 SEK per compartment.",
  "Travel day dinner can be expensed in Pleo for Örebro, Gothenburg, Ulf and Johan T. Max 200 SEK per person.",
];

const schedule = [
  {
    day: "Day 1",
    date: "Tuesday",
    rows: [
      { time: "09:00-12:00", title: "Conference", text: "Starts as soon as we arrive at the hotel. Fika will be served." },
      { time: "12:15-13:15", title: "Lunch", text: "Lunch together before the afternoon activities." },
      { time: "13:30", title: "Transportation", text: "Transport to activities." },
      { time: "14:00-16:00", title: "XC Cycling & Climbing", text: "Activity block in Åre." },
      { time: "16:30", title: "Transportation back", text: "Return to the hotel." },
      { time: "16:45", title: "Luggage & check-in", text: "Pick up luggage and check in." },
      { time: "18:45", title: "Walk to restaurant", text: "We walk together to dinner." },
      { time: "19:00", title: "Dinner at Granen", text: "Tottvägen 127, 837 51 Åre." },
    ],
  },
  {
    day: "Day 2",
    date: "Wednesday",
    rows: [
      { time: "07:00-08:00", title: "Breakfast", text: "Breakfast in your apartments." },
      { time: "08:00-08:15", title: "Walk to Skistar Arena", text: "Årevägen 180, 837 52 Åre." },
      { time: "08:15-12:00", title: "Conference", text: "Fika will be served." },
      { time: "12:00-13:00", title: "Lunch", text: "Lunch together." },
      { time: "13:00-17:00", title: "Conference + secret activity", text: "Fika will be served." },
      { time: "18:00", title: "Apartment dinner", text: "Cook dinner and eat in your apartment. Enjoy the evening." },
    ],
  },
  {
    day: "Day 3",
    date: "Thursday",
    rows: [
      { time: "07:00-08:00", title: "Breakfast", text: "Breakfast in your apartments." },
      { time: "08:00-08:15", title: "Walk to Skistar Arena", text: "Årevägen 180, 837 52 Åre." },
      { time: "08:15-11:30", title: "Conference", text: "Fika will be served." },
      { time: "11:30-12:00", title: "Change clothes", text: "Get ready for rafting." },
      { time: "12:00", title: "Lunch to go", text: "Pick up lunch before leaving." },
      { time: "12:30", title: "Transportation", text: "Transport to the rafting activity." },
      { time: "13:00-16:30", title: "Rafting", text: "Afternoon rafting activity." },
      { time: "16:45", title: "Transportation back", text: "Return to the apartments." },
      { time: "19:45", title: "Walk to restaurant", text: "Årevägen 78, 837 52 Åre." },
      { time: "20:00", title: "Dinner at Mister French", text: "Dinner together in Åre." },
    ],
  },
  {
    day: "Day 4",
    date: "Friday",
    rows: [
      { time: "07:00-07:30", title: "Checkout", text: "Check out and walk to Holiday Club." },
      { time: "07:30-09:00", title: "Breakfast at Holiday Club", text: "Åre Strand 50, 837 52 Åre." },
      { time: "09:00-11:00", title: "Conference", text: "Coffee will be served." },
      { time: "11:30", title: "Lunch to go", text: "Pick up lunch before departure." },
      { time: "12:00", title: "Travel home begins", text: "Transportation to the airport." },
    ],
  },
];

const activities = [
  {
    title: "XC Cycling",
    text: "The climbing activity is part of Day 1. Bring training clothes, shoes with flat soles and gloves if you prefer them.",
  },
  {
    title: "Climbing",
    text: "The climbing activity is part of Day 1. Detailed instructions will be confirmed closer to the activity.",
  },
  {
    title: "Rafting",
    text: "Bring a base layer for your upper body, sneakers with warm socks, swimwear, towel and preferably a warm fleece or wool sweater. You will receive a wetsuit, life vest and helmet on site.",
  },
];

const expenses = [
  {
    title: "Expenses with Pleo",
    text: "Use the expense type/category called Åre for food, beverages or other necessary purchases related to the conference trip. Add names to the expenses.",
  },
  {
    title: "Other expenses",
    text: "If you pay transfers in Sweden with your own credit card, report the expense in Kleer. In the description, write what type of receipt it is and the names of everyone involved.",
  },
  {
    title: "Transfer home",
    text: "Airport transfers home can be reported up to 129 SEK per way. If you share a cab, deduct 129 SEK per person from the total taxi price and add names to the expense.",
  },
];

const packing = [
  "Warm jacket",
  "Swimwear for sauna",
  "Comfortable shoes of your choice",
  "Computer, if your manager says you need one",
  "Good mood",
];

const homeTravel = [
  { route: "Åre - Östersund", time: "TBA" },
  { route: "Östersund - Stockholm Arlanda", time: "15:50-16:50" },
  { route: "Stockholm Arlanda - Gothenburg Landvetter", time: "17:55-18:55" },
  { route: "Stockholm Arlanda - Örebro", time: "TBA" },
];

const checkIn = [
  "Gothenburg and Stockholm flights are handled by the travel agency. Boarding cards will arrive by email from Annika at Smarttravel.",
  "For other flights, you are responsible for checking in online using the ticket information from Annika at Smarttravel.",
  "All flights include one checked bag, one carry-on bag and one personal item.",
  "Some people have other flight times or routes. Those people have been contacted by Maja or Sandra.",
];

export default function Home() {
  return (
    <main>
      <header className="siteHeader">
        <a className="brand" href="#top" aria-label="Yearly conference in Åre">
          <Image
            className="brandLogo"
            src="/visiba_symbol_blue.svg"
            alt=""
            width={34}
            height={32}
            priority
          />
          <span>Åre Conference</span>
        </a>
        <nav className="navLinks" aria-label="Main navigation">
          <a href="#travel">Travel</a>
          <a href="#program">Program</a>
          <a href="#activities">Activities</a>
          <a href="#practical">Practical</a>
          <a className="navCta" href="#home">Home trip</a>
        </nav>
      </header>

      <section className="hero" id="top" aria-label="Yearly conference in Åre">
        <Image
          className="heroImage"
          src="/are-conference-hero.png"
          alt="Conference travelers arriving at a mountain hotel in Åre"
          fill
          priority
          sizes="100vw"
        />
        <div className="heroShade" />
        <div className="heroContent">
          <p className="eyebrow">Yearly conference</p>
          <h1>Åre, September 7-11.</h1>
          <p className="heroLead">
            It is finally time for the yearly conference. This page gathers the
            travel details, program, accommodation, expenses and packing notes
            you need before we leave.
          </p>
          <div className="heroActions" aria-label="Primary links">
            <a className="primaryButton" href="#program">View program</a>
            <a className="secondaryButton" href="#travel">Travel details</a>
          </div>
        </div>
      </section>

      <section className="quickFacts" aria-label="Quick facts">
        <div className="sectionInner factGrid">
          {quickFacts.map((item) => (
            <article className="fact" key={item.value}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="introSection">
        <div className="sectionInner introGrid">
          <div>
            <p className="sectionKicker">Introduction</p>
            <h2>Everything you need to know before the trip.</h2>
          </div>
          <div className="introCopy">
            <p>
              We are going to Åre for our yearly conference from September 7th
              to 11th. If you have any questions, please reach out to Sandra
              Jacobsson.
            </p>
            <p>
              We will stay in shared apartments at Brunkulla, travel up by night
              train, spend our days in conference sessions and activities, and
              travel home on Friday by flights.
            </p>
          </div>
        </div>
      </section>

      <section className="travelSection" id="travel">
        <div className="sectionInner twoColumn">
          <div>
            <p className="sectionKicker">Travel to Åre</p>
            <h2>Night train on September 7th.</h2>
            <p className="sectionLead">
              We travel to Åre by night train. Coordinate with your group before
              departure and make sure breakfast is covered for your compartment.
            </p>
          </div>
          <div className="detailPanel">
            <h3>Train schedule</h3>
            <div className="routeList">
              {travelToAre.map((item) => (
                <div className="routeRow" key={item.route}>
                  <span>{item.route}</span>
                  <strong>{item.time}</strong>
                </div>
              ))}
            </div>
            <ul className="noteList">
              {travelNotes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="lodgingSection">
        <div className="sectionInner lodgingPanel">
          <div>
            <p className="sectionKicker">Accommodation</p>
            <h2>Brunkulla</h2>
            <p className="sectionLead">Årevägen 150, 837 52 Åre</p>
          </div>
          <div className="lodgingDetails">
            <p>
              You will share an apartment with colleagues. Your room and room
              mates will be announced later on.
            </p>
            <span className="badge">Sauna included</span>
          </div>
        </div>
      </section>

      <section className="programSection" id="program">
        <div className="sectionInner">
          <div className="sectionHeading">
            <p className="sectionKicker">Program</p>
            <h2>Day-by-day schedule</h2>
          </div>
          <div className="scheduleGrid">
            {schedule.map((day) => (
              <article className="dayPanel" key={day.day}>
                <div className="dayHeader">
                  <span>{day.day}</span>
                  <strong>{day.date}</strong>
                </div>
                <div className="scheduleRows">
                  {day.rows.map((row) => (
                    <div className="timeSlot" key={`${day.day}-${row.time}-${row.title}`}>
                      <time>{row.time}</time>
                      <div>
                        <h3>{row.title}</h3>
                        <p>{row.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="activitiesSection" id="activities">
        <div className="sectionInner">
          <div className="sectionHeading">
            <p className="sectionKicker">Activities</p>
            <h2>What to prepare for.</h2>
          </div>
          <div className="activityGrid">
            {activities.map((item) => (
              <article className="infoCard" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="practicalSection" id="practical">
        <div className="sectionInner twoColumn">
          <div>
            <p className="sectionKicker">Practical</p>
            <h2>Expenses and packing.</h2>
          </div>
          <div className="stack">
            <div className="expenseGrid">
              {expenses.map((item) => (
                <article className="expenseItem" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
            <div className="packingPanel">
              <h3>Packing</h3>
              <ul className="checkList">
                {packing.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="homeSection" id="home">
        <div className="sectionInner twoColumn">
          <div>
            <p className="sectionKicker">Travel from Åre</p>
            <h2>Home journey on September 11th.</h2>
            <p className="sectionLead">
              Transfer to the airport starts after the Friday conference block.
              Keep an eye out for the final Åre-Östersund transfer time.
            </p>
          </div>
          <div className="detailPanel">
            <h3>Home travel</h3>
            <div className="routeList">
              {homeTravel.map((item) => (
                <div className="routeRow" key={item.route}>
                  <span>{item.route}</span>
                  <strong>{item.time}</strong>
                </div>
              ))}
            </div>
            <ul className="noteList">
              {checkIn.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
