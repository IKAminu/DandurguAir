import type { Page } from "../App";

type ArticleId = "award" | "saudia" | "legacy";

interface NewsArticleProps {
  article: ArticleId;
  navigate: (page: Page) => void;
}

const articles = {
  award: {
    category: "Company News",
    title: "A Lifetime of Service Recognised: Alhaji Aliyu Aminu Dandurgu Receives NANTA Leadership Award",
    description: "Dandurgu Air Travel & Tours celebrates its founder, Alhaji Aliyu Aminu Dandurgu, following the presentation of the NANTA Leadership Award at the Northern Zones End-of-Year Dinner and Awards Night.",
    image: "/images/news/nanta-leadership-award-aliyu-aminu-dandurgu.jpeg",
    imageAlt: "Alhaji Aliyu Aminu Dandurgu with his NANTA Leadership Award",
    caption: "Alhaji Aliyu Aminu Dandurgu delivering his address at the NANTA event.",
    body: <>
      <p>Some recognitions mark a particular achievement. Others acknowledge years of showing up, contributing and helping sustain an industry. For Dandurgu Air Travel &amp; Tours Ltd, the recent presentation of the NANTA Leadership Award to its founder, Alhaji Aliyu Aminu Dandurgu, belongs to the latter.</p>
      <p>The award was presented at the Northern Zones End-of-Year Dinner and Awards Night of the National Association of Nigeria Travel Agencies (NANTA). Its inscription reads: <strong>“NANTA Leadership Award: Presented to Aliyu Aminu Dandurgu with sincere appreciation for long years of loyalty and dedicated service to NANTA.”</strong></p>
      <p>The recognition followed the conclusion of his nine-year tenure as a member of NANTA's Board of Trustees. During that period, he served within the association's leadership structure and remained involved in the work of an organisation that represents travel agencies and professionals across Nigeria.</p>
      <p>In accepting the award, Alhaji Aliyu dedicated it to NANTA and AHUON, acknowledging the support both had given him throughout his career in the industry. The dedication reflected the collaborative nature of travel: an industry in which professional relationships, shared standards and institutional support matter just as much as the individual businesses delivering services to travellers.</p>
      <p>For Dandurgu, the award carries a meaning that reaches beyond the ceremony. The company was established in Kano in 2008, drawing on its founder's long experience in aviation and travel. The values that inform the business today, including discipline, integrity, responsibility and respect for the traveller, were shaped over years of work in the sector.</p>
      <p>This is the most recent in a series of recognitions received by Alhaji Aliyu over his years in the industry. Dandurgu will share further milestones in due course. For now, the company is pleased to acknowledge this recognition and to thank NANTA and AHUON for the support extended to its founder.</p>
      <p>We congratulate Alhaji Aliyu Aminu Dandurgu on the NANTA Leadership Award and recognise the many colleagues and institutions whose work continues to strengthen Nigeria's travel industry.</p>
    </>,
  },
  saudia: {
    category: "Aviation & Industry",
    title: "From Kano to Abuja: The History Behind Saudia's New Nigeria–Jeddah Route",
    description: "Saudia's scheduled Abuja–Jeddah service is the latest chapter in Nigeria's long aviation and pilgrimage connection with Saudi Arabia, a story in which Kano played an early role.",
    image: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "Commercial passenger aircraft in flight",
    caption: "A commercial aircraft in flight. Image illustrative; not a photograph of the inaugural Abuja service.",
    body: <>
      <p>When Saudia begins its scheduled direct service between Abuja and Jeddah on 26 January 2027, it will add an important connection for travellers in Nigeria's capital and surrounding states. The airline has announced three weekly flights, restoring Abuja to its international network.</p>
      <p>The development is significant in its own right. But it also invites a longer look at the relationship between Nigeria and Saudi Arabia, and at the different cities that have served as gateways for that journey.</p>
      <h2>Kano's place in the history of pilgrimage travel</h2>
      <p>Long before Abuja became Nigeria's capital, Kano was already an important centre of commerce and movement across the Sahel. Its connections with the wider Muslim world were shaped by trade, scholarship and pilgrimage. For generations, people from northern Nigeria travelled towards the Hijaz for Hajj, often as part of journeys that crossed several territories and involved long periods away from home.</p>
      <p>Air travel changed the scale and duration of that journey. Historical research records the introduction of flights to Jeddah from Kano in 1948, while flights from Lagos followed in 1957. The early air routes helped make pilgrimage faster and gradually transformed how Nigerian pilgrims travelled. This is a more precise way to understand the 1948 milestone: it marks the early development of air travel for Hajj from Kano, not the existence of today's kind of regular commercial route.</p>
      <p>The historical relationship between Kano and Jeddah also found expression in the term <em>'Yan Kano-Jiddah</em>, associated with people whose lives and livelihoods connected the two places through travel and commerce. The phrase points to a social and commercial corridor that existed alongside the movement of pilgrims.</p>
      <h2>The scale of organised Hajj airlift</h2>
      <p>As Nigeria's aviation sector developed, airlines took on a major role in moving pilgrims between Nigeria and Saudi Arabia. Kabo Air, based in Kano, became one of the important operators in this field. In the 2009 Hajj exercise, the airline was allocated 31,324 pilgrims. Contemporary reporting recorded that it completed their return airlift and served passengers across seven operational zones.</p>
      <p>That figure illustrates the scale and complexity of pilgrimage operations. Moving large numbers of people within strict seasonal windows requires aircraft, crews, airport coordination, ground handling and careful operational planning. It is a part of Nigerian aviation history that is often less visible than the passenger journey itself.</p>
      <h2>Abuja joins the direct connection</h2>
      <p>Abuja's new service reflects the changing geography of Nigerian air travel. As the Federal Capital Territory has grown in population and national importance, a direct connection to Jeddah offers another option for passengers travelling for Umrah, Hajj, business, tourism and family visits. It may also make onward connections through Saudia's Jeddah network more convenient.</p>
      <p>The airline's previous route decisions should not be reduced to the idea that Abuja was deliberately overlooked. Airlines evaluate routes through a range of commercial and operational considerations, and no verified public explanation has established why the service is being introduced at this particular time. What can be said is that the new route adds capacity and choice to the Nigeria–Saudi Arabia connection.</p>
      <h2>What happens next?</h2>
      <p>The important question will be how the route performs beyond the initial excitement of its launch. Demand for Hajj and Umrah is a major part of the market, but year-round sustainability will also depend on business travel, visiting friends and relatives, tourism, onward connections and the wider strength of bilateral links.</p>
      <p>For travellers, additional direct capacity can mean more choice in planning a journey. For the travel industry, it creates an opportunity to help customers understand schedules, connections, seasonal demand and the practical differences between available routes.</p>
      <p>At Dandurgu Air Travel &amp; Tours, we welcome the development. Our own history is closely connected to the movement of Nigerian travellers, particularly those undertaking journeys of religious significance. We look forward to seeing stronger air links between Nigeria and Saudi Arabia, and to helping our customers plan those journeys with clarity and confidence.</p>
    </>,
    sources: [
      { label: "TheCable: Saudia shifts Abuja–Jeddah launch to January 2027", url: "https://www.thecable.ng/saudia-airlines-shifts-abuja-jeddah-flight-launch-to-january-2027/" },
      { label: "University of Michigan: Mobilizing the Hajj in Southwest Nigeria", url: "https://deepblue.lib.umich.edu/bitstream/2027.42/151740/1/sarakatz_1.pdf" },
      { label: "Vanguard: Kabo Air completes airlift of pilgrims from Saudi Arabia", url: "https://www.vanguardngr.com/2010/01/kabo-air-completes-airlift-of-pilgrims-from-s-arabia/" },
      { label: "National Hajj Commission of Nigeria: The Hajj Exercise in Nigeria", url: "https://nahcon.gov.ng/wp-content/uploads/2018/06/The_Hajj_Exercise_in_Nigeria_Final_Document_.pdf" },
    ],
  },
  legacy: {
    category: "Our Story",
    title: "Four Decades in Aviation: The Experience and Principles Behind Dandurgu",
    description: "The professional journey of Alhaji Aliyu Aminu Dandurgu, from Nigerian Airways and Kabo Air to the establishment of Dandurgu Air Travel & Tours in Kano in 2008.",
    image: "/images/news/nanta-leadership-award-aliyu-aminu-dandurgu.jpeg",
    imageAlt: "Alhaji Aliyu Aminu Dandurgu, founder of Dandurgu Air Travel & Tours",
    caption: "Alhaji Aliyu Aminu Dandurgu, whose aviation experience shaped the foundations of the company.",
    body: <>
      <p>Dandurgu Air Travel &amp; Tours Ltd was established in Kano in 2008. Its foundations, however, were laid much earlier, through a career that took its founder, Alhaji Aliyu Aminu Dandurgu, across different parts of Nigeria's aviation industry and into international airline operations.</p>
      <p>For him, aviation was more than a profession. It was a field in which decisions carried real consequences, where operational discipline mattered and where the ability to respond under pressure could determine whether people reached their destinations safely and on time.</p>
      <h2>Learning the industry at Nigerian Airways</h2>
      <p>His career began at Nigerian Airways, where he served in management roles in Nigeria. His work and operational experience led to a posting in Lagos, one of the airline's major operational centres. The experience provided a close view of the coordination required to keep an airline functioning across people, aircraft, schedules and stations.</p>
      <p>He was later selected from a pool of 12 candidates for appointment as the airline's Regional Manager in the United Kingdom. The role widened the geographical scope of his responsibilities and placed him within the airline's international operations, overseeing its UK regional retail and operational activities.</p>
      <h2>Operational leadership at Kabo Air</h2>
      <p>After Nigerian Airways, he continued his career in Nigeria's private aviation sector. As Executive Director of Operations at Kabo Air, one of the pioneering private airlines associated with northern Nigeria, he was involved in the demanding work of coordinating flight operations and international passenger movements.</p>
      <p>Some of the most challenging responsibilities arose around Hajj operations. During the aviation fuel crisis of 2006, he helped coordinate emergency flight rescheduling and refuelling arrangements intended to bring Nigerian pilgrims stranded in Jeddah back home. In 2007, he was again involved in efforts to assist intending pilgrims who faced being left behind after international flight deadlines had passed. These episodes demanded coordination, persistence and attention to the people whose journeys depended on the outcome.</p>
      <p>The work of a pilgrimage operation extends far beyond the flight itself. It involves managing time-sensitive arrangements, responding to changing conditions and coordinating across multiple organisations. Those experiences became part of the practical knowledge he would later bring into his own company.</p>
      <h2>Further leadership and the founding of Dandurgu</h2>
      <p>His aviation career also included leadership at Savannah Air, where he served as Chief Executive Officer. Across these roles, he developed experience in airline operations, charter services and the relationships required to work in a complex and highly regulated industry.</p>
      <p>In 2008, he established Dandurgu Air Travel &amp; Tours Ltd in Kano. The aim was to build an independent travel business informed by years of practical industry experience, with services centred on travel arrangements and pilgrimage operations.</p>
      <p>The company's work has continued to include journeys of particular personal significance, especially Hajj and Umrah. These are not ordinary trips for the people undertaking them. They require careful preparation, reliable coordination and an understanding of the responsibilities involved in helping travellers fulfil an important obligation.</p>
      <h2>Principles that outlast a career</h2>
      <p>Experience alone does not define a business. The standards by which that experience is applied matter just as much. The principles associated with Alhaji Aliyu's approach are discipline in execution, integrity in business and an unwillingness to compromise standards for convenience.</p>
      <p>In travel, trust is built through details that customers may never see: decisions made when plans change, the accuracy of information, the handling of responsibilities and the care taken to resolve problems. Promises matter, but the conduct behind them matters more.</p>
      <p>He has also placed importance on mentoring younger professionals and sharing knowledge gained over decades in the industry. For him, leadership is not only about the organisation one builds or the positions one holds. It is also about helping others develop the judgement and principles to build responsibly in their own right.</p>
      <p>That is the experience behind Dandurgu. The company was founded in 2008, but its approach was shaped by a much longer journey through Nigerian aviation. As the industry changes and new generations take on greater responsibility, the task is to carry forward what remains essential: sound judgement, reliable execution and integrity in the service of every traveller.</p>
    </>,
  },
};

export default function NewsArticle({ article, navigate }: NewsArticleProps) {
  const story = articles[article];
  return (
    <div className="bg-white">
      <article className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-16">
        <a href="/news/" onClick={(event) => { event.preventDefault(); navigate("news"); }} className="mb-10 inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[var(--color-brand-blue)] hover:text-[var(--color-brand-orange)]">← ALL NEWS &amp; INSIGHTS</a>
        <header className="mb-8">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-brand-orange)]">{story.category}</p>
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-[var(--color-dark)] md:text-5xl" style={{ fontFamily: "var(--font-display)" }}>{story.title}</h1>
          <p className="mt-6 text-lg leading-relaxed text-[var(--color-muted)]">{story.description}</p>
          <p className="mt-5 text-xs text-[var(--color-muted)]">Dandurgu Air Travel &amp; Tours Ltd · December 2026</p>
        </header>
        <figure className="mb-10 overflow-hidden rounded-xl bg-[var(--color-off-white)]">
          <img src={story.image} alt={story.imageAlt} className="max-h-[560px] w-full object-cover" />
          <figcaption className="px-4 py-3 text-xs leading-relaxed text-[var(--color-muted)]">{story.caption}</figcaption>
        </figure>
        <div className="news-article-body space-y-6 text-[16px] leading-[1.85] text-[var(--color-dark)]">
          {story.body}
        </div>
        {"sources" in story && story.sources && (
          <aside className="mt-12 border-t border-[var(--color-border)] pt-7">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-[var(--color-dark)]">Sources &amp; further reading</h2>
            <ul className="space-y-2 text-sm text-[var(--color-brand-blue)]">
              {story.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer" className="underline decoration-[var(--color-brand-blue)]/30 underline-offset-4 hover:text-[var(--color-brand-orange)]">{source.label} ↗</a></li>)}
            </ul>
          </aside>
        )}
        <div className="mt-12 rounded-xl bg-[var(--color-off-white)] p-7 md:p-9">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-[var(--color-brand-blue)]">Planning a journey?</p>
          <h2 className="text-2xl font-bold text-[var(--color-dark)]" style={{ fontFamily: "var(--font-display)" }}>Speak with the Dandurgu team.</h2>
          <button onClick={() => navigate("contact")} className="mt-5 rounded bg-[var(--color-brand-orange)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--color-brand-orange-hover)]">CONTACT US</button>
        </div>
      </article>
    </div>
  );
}
