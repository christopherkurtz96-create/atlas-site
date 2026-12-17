import json, os
D = os.path.dirname(os.path.abspath(__file__)) + "/pages"

concrete_removal = dict(
    path="/concrete/concrete-removal/",
    title="Concrete Removal in Columbia, MO | Atlas Demolition",
    meta="Slab, driveway, sidewalk and foundation removal in Columbia and Mid-Missouri. Broken out, hauled to a recycler, ground left ready. Pour-back available.",
    keywords="concrete removal Columbia MO, concrete demolition Columbia MO, slab removal, concrete tear out, driveway removal, foundation removal, concrete removal cost per square foot, sidewalk removal Missouri",
    h1="Concrete Removal in Columbia, MO",
    subtitle="Slabs, driveways, sidewalks, patios, footings and foundations. Broken out, hauled off, recycled, and poured back if you want it.",
    crumbs=[["/","Home"],["/concrete/","Site Work"],["/concrete/concrete-removal/","Concrete Removal"]],
    og_image="/images/concrete-wall-removal-excavator.jpg",
    service={"name":"Concrete removal","type":"Concrete demolition"},
    cta_h2="Got concrete that needs to go?",
    cta_p="Send us the square footage and a couple of photos. We'll come look at it and put a fixed price in writing.",
    body="""                    <p>We break out and haul off concrete. Slabs, driveways, sidewalks, patios, pool decks, footings, retaining walls, and the foundations left behind after a teardown. Our Cat 308 with a hydraulic breaker does the breaking, a grapple does the loading, and the loads go to a concrete recycler in Boone County, not a landfill. If you want it poured back, our concrete crew does that on the same contract. One contractor from the first saw cut to the last broom finish.</p>

                    <img src="/images/concrete-wall-removal-excavator.jpg" alt="Excavator with a breaker taking out a concrete retaining wall on a Columbia, MO job site" loading="lazy" style="border-radius:12px;margin:24px 0;width:100%;max-height:520px;object-fit:cover">

                    <h2>What we remove</h2>
                    <ul>
                        <li><strong>Driveways and aprons.</strong> Saw-cut clean at the garage slab and the city sidewalk, broken, hauled. Widening and re-pours quoted on the same proposal.</li>
                        <li><strong>Slabs.</strong> Garage floors, shop floors, shed pads, old basketball courts, mobile home pads. Four inch to eight inch, reinforced or not.</li>
                        <li><strong>Sidewalks and patios.</strong> Including the ones poured against the house that now drain toward it.</li>
                        <li><strong>Footings and foundations.</strong> Block or poured walls and footings left after a house or garage comes down, and the basement backfill that follows. See <a href="/site-work/">site work after demolition</a>.</li>
                        <li><strong>Retaining walls.</strong> Poured, block or railroad-tie walls that have leaned past saving. See <a href="/blog/retaining-wall-removal-columbia-mo">how retaining wall removal works and what it costs</a>.</li>
                        <li><strong>Pool decks and pool shells.</strong> Decks removed with the shell broken and buried or hauled. See <a href="/blog/pool-removal-columbia-mo">pool removal in Columbia</a>.</li>
                        <li><strong>Commercial flatwork.</strong> Loading docks, dumpster pads, sidewalks and small lots. Full parking lots have their own page: <a href="/concrete/parking-lot-removal/">parking lot removal and replacement</a>.</li>
                    </ul>

                    <h2>What's included</h2>
                    <ul>
                        <li>Utility locates through Missouri 811 before we break anything</li>
                        <li>Saw-cutting where the removal meets concrete that stays, so the edge is straight and the neighbor slab is not cracked</li>
                        <li>Breaking, loading and hauling with our own equipment and trucks</li>
                        <li>Rebar and wire mesh cut out and hauled with the concrete</li>
                        <li>Recycling at a crushing facility, billed at actual tonnage</li>
                        <li>Sub-grade left rough-graded and compacted, ready for a new pour, gravel, or topsoil and seed</li>
                    </ul>

                    <h2>What's not included</h2>
                    <ul>
                        <li>Concrete leveling, mudjacking, crack filling or patch repair. We don't do it. If a slab can be saved with those, we'll tell you and you can call someone who does.</li>
                        <li>Small stand-alone jobs under a couple thousand dollars that aren't next to other work we're doing. The excavator and trucks cost the same to show up for 80 square feet as they do for 800.</li>
                        <li>Underground tanks, hazardous material, or contaminated soil. If we find it, we stop and talk.</li>
                    </ul>

                    <h2>How concrete removal pricing works</h2>
                    <p>You get a fixed price for mobilization, equipment and crew. Disposal is billed as a pass-through at actual loads and tonnage, with the recycler's tickets attached to the invoice. Nothing is marked up on the dump side. Typical Mid-Missouri ranges:</p>
                    <table>
                        <thead><tr><th>Job</th><th>Typical range</th></tr></thead>
                        <tbody>
                            <tr><td>Driveway, 4-inch unreinforced, 600 to 800 sq ft</td><td>$2,500 to $5,000</td></tr>
                            <tr><td>Driveway or slab, 6-inch with rebar or mesh</td><td>$4 to $8 per sq ft</td></tr>
                            <tr><td>Sidewalk or patio</td><td>$3 to $6 per sq ft</td></tr>
                            <tr><td>Foundation walls and footings after a teardown</td><td>$4,000 to $12,000</td></tr>
                            <tr><td>Retaining wall, per linear foot, depending on height</td><td>$40 to $120</td></tr>
                            <tr><td>Disposal and recycling, pass-through</td><td>$40 to $90 per ton</td></tr>
                        </tbody>
                    </table>
                    <p>Thickness, reinforcement, how close the excavator can get, and the distance to the recycler are what move these numbers. A four-inch patio with a straight shot from the street is the bottom of the range. An eight-inch reinforced shop floor behind a fence with a 30-inch gate is the top. A site visit gets you a firm number. Read more in our <a href="/blog/concrete-removal-cost-columbia-mo">concrete removal cost guide</a>.</p>

                    <h2>How the job goes</h2>
                    <ul>
                        <li><strong>Site visit.</strong> We measure, check thickness at an edge, look at access and where the trucks stage.</li>
                        <li><strong>Written proposal.</strong> Fixed price for the removal, disposal as pass-through, and the pour-back option priced separately if you want it.</li>
                        <li><strong>Locates.</strong> Missouri 811 is called before we cut. Private lines (irrigation, low-voltage, a line to the shop) are the owner's to flag, and we'll walk it with you.</li>
                        <li><strong>Saw-cut, break, load, haul.</strong> Most driveways are one day. A foundation after a teardown is two to three.</li>
                        <li><strong>Grade.</strong> Sub-grade rough-graded and compacted. If a new pour is coming, we set the base for it.</li>
                    </ul>

                    <h2>We put it back</h2>
                    <p>Most people who call about removing a driveway need a driveway when we leave. Our concrete crew pours it back under our contract, with our warranty and their certificate of insurance on file. Base rock, compaction, forms, reinforcement, a proper pour and control joints, broom finish, and seven days of cure before you park on it. See <a href="/concrete/driveway-replacement/">driveway removal and replacement</a> for how that works and what it costs.</p>

                    <div class="callout">
                        <h3>Request a free estimate</h3>
                        <p>Square footage, thickness if you know it, and two photos. That's enough for us to schedule a look and send a fixed price. <a href="/estimate/">Free estimate</a> or call <a href="tel:5732346641">(573) 234-6641</a>.</p>
                    </div>

                    <h2>Where we work</h2>
                    <p>Columbia, Jefferson City, Fulton, Moberly, Fayette, Boonville, Ashland and the rest of Mid-Missouri within about 45 minutes of Columbia. Farther out is fine for larger jobs.</p>

                    <h2>Related</h2>
                    <ul>
                        <li><a href="/concrete/parking-lot-removal/">Parking lot removal and replacement</a></li>
                        <li><a href="/concrete/driveway-replacement/">Concrete driveway replacement</a></li>
                        <li><a href="/blog/concrete-removal-cost-columbia-mo">Concrete removal cost in Columbia, MO</a></li>
                        <li><a href="/blog/concrete-removal-columbia-mo">Concrete removal: driveways, slabs and foundations</a></li>
                        <li><a href="/demolition/structural/">House and garage demolition</a></li>
                    </ul>
""",
    faqs=[
        ["How much does it cost to remove a concrete driveway in Columbia, MO?",
         "A standard two-car driveway of 600 to 800 square feet at four inches thick runs $2,500 to $5,000 to remove, including hauling and recycling. Six-inch reinforced concrete pushes that to $4 to $8 per square foot because it breaks slower and weighs more. The two things that move the price most are reinforcement and access. If the excavator can sit on the driveway and the trucks can back right up to it, you're at the low end."],
        ["Do you haul it all away, and how is disposal billed?",
         "Yes. Every load leaves in our trucks and goes to a concrete recycler. Disposal is billed as a pass-through at the recycler's actual per-ton rate, currently $40 to $90 a ton depending on the facility and whether the concrete is clean. The scale tickets come with the invoice. We don't mark up the dump side, so there's no reason to guess low on tonnage in the bid."],
        ["Do you recycle the concrete?",
         "Yes, almost all of it. Clean concrete goes to a crushing facility in the Columbia area where it becomes base rock for the next project, sometimes ours. It's cheaper per ton than landfill and the recycler doesn't care about rebar as long as it's cut short. Concrete with a lot of soil, asphalt or wood mixed in costs more to dump, which is why we keep loads sorted on site."],
        ["Will you pour new concrete after the removal?",
         "Yes. Our concrete crew pours driveways, patios, sidewalks, pads and slabs under our contract and warranty. It's quoted on the same proposal as the removal, so you have one price for the whole job and one company to call. If you'd rather use your own finisher, that's fine too. We'll leave the sub-grade compacted and ready for their forms."],
        ["Can you remove concrete without damaging the slab next to it?",
         "That's what the saw is for. We cut a straight line where the removal meets concrete that stays, whether that's your garage floor, the city sidewalk or a neighbor's driveway, and break away from the cut. The breaker never touches the side you're keeping. On thin slabs we cut full depth; on thick reinforced slabs we cut deep enough to control the fracture and finish the rebar by hand."],
        ["How long does a concrete removal take?",
         "A driveway, patio or sidewalk is usually one day on site. A foundation and footings left after a house teardown is two to three days including backfill. Parking lots are phased and take a week or more. Weather matters less than people think; we can break and haul in most conditions, but we won't run trucks across a soft yard and leave you ruts."],
        ["Do you handle utility locates?",
         "Yes. We call Missouri 811 before any cutting or breaking, and we wait the required time for the public utilities to mark. Private lines aren't covered by 811: irrigation, landscape lighting, a buried line to a shop or a well. We walk the site with you before we start so those get flagged. If we hit something nobody knew about, we stop and call you before going further."],
        ["How far from Columbia do you travel for concrete removal?",
         "About 45 minutes in any direction: Jefferson City, Fulton, Moberly, Fayette, Boonville, Ashland and the towns between. Mobilization is part of the fixed price, so a small job 40 minutes out costs more per square foot than the same job across town. Larger jobs are worth the drive anywhere in Mid-Missouri."],
    ],
)

parking_lot = dict(
    path="/concrete/parking-lot-removal/",
    title="Parking Lot Removal & Replacement in Columbia, MO | Atlas",
    meta="Commercial parking lot removal in Columbia and Mid-Missouri. Asphalt or concrete taken out in phases and a new lot poured or paved. (573) 234-6641.",
    keywords="parking lot removal Columbia MO, parking lot demolition, asphalt removal Columbia MO, parking lot replacement cost, commercial concrete removal, lot tear out and replacement, asphalt lot removal Missouri",
    h1="Parking Lot Removal and Replacement in Columbia, MO",
    subtitle="Asphalt or concrete. Taken out in phases so your customers still have somewhere to park, hauled off, and put back with a base that will last.",
    crumbs=[["/","Home"],["/concrete/","Site Work"],["/concrete/parking-lot-removal/","Parking Lot Removal & Replacement"]],
    og_image="/images/concrete-lot-prep-excavator-wide.jpg",
    service={"name":"Parking lot removal and replacement","type":"Parking lot contractor"},
    cta_h2="Time to replace the lot?",
    cta_p="Send us the address and roughly how many spaces. We'll walk it, check the base, and send a phased proposal with a fixed price.",
    body="""                    <p>Old lots crack, heave, hold water and drain the wrong way. We take them out, asphalt or concrete, and put a new one back: base, grade, drainage, surface, curbs and striping. The removal is our excavator and our trucks. The new surface is our concrete or asphalt crew under our contract and warranty. We phase the work so tenants and customers keep a place to park, and you deal with one company from the first saw cut to the last stripe.</p>

                    <img src="/images/concrete-lot-prep-excavator-wide.jpg" alt="Atlas excavator on a graded gravel lot in Columbia, MO with the crew setting grade for a new surface" loading="lazy" style="border-radius:12px;margin:24px 0;width:100%;max-height:520px;object-fit:cover">

                    <h2>Who this is for</h2>
                    <p>Property owners and managers of retail strips, offices, churches, apartment complexes, schools, shops and light-industrial buildings, with lots from about 5,000 to 60,000 square feet. We sell owner-direct. If you're a general contractor with a lot in a larger scope, we'll bid that too. This is not a patch-and-seal service. If your lot needs crack fill and a sealcoat, a paving maintenance company will do that cheaper than we will.</p>

                    <h2>What's included</h2>
                    <ul>
                        <li>Saw-cut and phased removal of the asphalt or concrete surface</li>
                        <li>Curb, gutter, island, wheel stop, sign base and light pole base removal as needed</li>
                        <li>Base evaluation: reuse it, re-grade it, or replace it. This is the decision that decides whether the new lot lasts</li>
                        <li>Hauling and recycling, billed at actual tonnage. Asphalt millings and clean concrete are both recycled</li>
                        <li>Replacement: new or reworked gravel base, compaction, concrete or asphalt surface, curbs, ADA stalls and ramps where required, striping</li>
                        <li>Drainage correction as part of the regrade, so water leaves the lot instead of sitting in it</li>
                        <li>Traffic control and phasing plan so part of the lot stays open</li>
                    </ul>

                    <h2>What's not included</h2>
                    <ul>
                        <li>Sealcoating, crack filling, pothole patching, or overlay on top of a failing base</li>
                        <li>Underground storm structures, detention basins, or utility relocation beyond what we uncover in the removal. If the regrade needs new inlets, we'll price them, but that's a separate line</li>
                        <li>Lots under roughly $10,000 in total scope. Mobilization for this kind of work doesn't pencil below that</li>
                    </ul>

                    <h2>How parking lot pricing works</h2>
                    <p>Fixed price for removal labor and equipment. Disposal billed as pass-through at actual tonnage. Replacement priced per square foot on the same proposal, broken out so you can see removal, base and surface separately. Typical Mid-Missouri ranges:</p>
                    <table>
                        <thead><tr><th>Job</th><th>Typical range</th></tr></thead>
                        <tbody>
                            <tr><td>Asphalt lot removal</td><td>$1.50 to $3.50 per sq ft</td></tr>
                            <tr><td>Concrete lot removal</td><td>$3 to $6 per sq ft</td></tr>
                            <tr><td>New asphalt lot, base plus 3-inch surface</td><td>$4 to $8 per sq ft</td></tr>
                            <tr><td>New concrete lot, base plus 6-inch reinforced</td><td>$8 to $14 per sq ft</td></tr>
                            <tr><td>Curb and gutter, per linear foot</td><td>$25 to $45</td></tr>
                            <tr><td>Striping and ADA signage</td><td>$800 to $3,500</td></tr>
                            <tr><td>Disposal and recycling, pass-through</td><td>$40 to $90 per ton</td></tr>
                        </tbody>
                    </table>
                    <p>A worked example: a 15,000 square foot asphalt lot, roughly 40 spaces, removed and repaved runs $60,000 to $150,000 all in, with the tear-out at $22,000 to $52,000 of that. The swing is almost entirely the base. A lot with a sound base that just needs the surface replaced costs about half of one whose base has turned to mud and has to be dug out and rebuilt. We core or dig a test hole on the site visit so the proposal is built on what's actually under there.</p>

                    <h2>Asphalt or concrete?</h2>
                    <p>Asphalt is cheaper up front, faster to open, and easier to patch later. It needs sealcoating every few years and a new surface in 15 to 20. Concrete costs roughly twice as much to install, takes a week to cure before traffic, and then mostly gets left alone for 30 years. Dumpster pads, drive lanes with truck traffic and drainage swales are usually concrete even in an asphalt lot. We'll price it both ways if you want to see the difference.</p>

                    <h2>How the job goes</h2>
                    <ul>
                        <li><strong>Walk-through.</strong> Count spaces, check drainage, find the low spots, test the base.</li>
                        <li><strong>Phasing plan.</strong> Drawn on the lot map. Usually two or three phases so half the lot stays open. Overnight and weekend work is available for busy retail.</li>
                        <li><strong>Written proposal.</strong> Removal, base, surface, curbs and striping as separate lines. Fixed price except disposal.</li>
                        <li><strong>Removal by phase.</strong> Saw-cut, break or mill, load, haul. Base evaluated as it's exposed.</li>
                        <li><strong>Base and grade.</strong> Rock added or reworked, compacted, graded to drain.</li>
                        <li><strong>Surface.</strong> Poured or paved by our crew. Curbs and ramps formed. Cure time observed.</li>
                        <li><strong>Striping and close-out.</strong> Stalls, ADA, arrows, fire lane. Cones come down.</li>
                    </ul>

                    <h2>Keeping the lot open</h2>
                    <p>Most owners can't close for two weeks. We split the lot into phases, keep the entrance and the front rows open, and put down temporary striping so the open half functions. For a church that means working Monday through Friday and clearing out for Sunday. For a restaurant it can mean removal at night. Tell us how the property is used and we'll build the phasing around it.</p>

                    <div class="callout">
                        <h3>Request a Free Estimate</h3>
                        <p>Address, approximate number of spaces, and whether it's asphalt or concrete. We'll schedule a walk and send a phased, fixed-price proposal. <a href="/estimate/">Free estimate</a> or call <a href="tel:5732346641">(573) 234-6641</a>.</p>
                    </div>

                    <h2>Where we work</h2>
                    <p>Columbia, Jefferson City, Fulton, Moberly, Fayette, Boonville, Ashland and the rest of Mid-Missouri within about 45 minutes of Columbia. Lot work travels well; a 20,000 square foot job is worth the drive anywhere in the region.</p>

                    <h2>Related</h2>
                    <ul>
                        <li><a href="/concrete/concrete-removal/">Concrete removal</a></li>
                        <li><a href="/concrete/driveway-replacement/">Driveway removal and replacement</a></li>
                        <li><a href="/blog/concrete-removal-cost-columbia-mo">Concrete removal cost in Columbia, MO</a></li>
                        <li><a href="/demolition/interior-selective/">Commercial strip-outs and selective demolition</a></li>
                        <li><a href="/site-work/">Site work: grading, base and drainage</a></li>
                    </ul>
""",
    faqs=[
        ["How much does it cost to remove a parking lot?",
         "Asphalt removal runs $1.50 to $3.50 per square foot in Mid-Missouri; concrete runs $3 to $6. A 15,000 square foot asphalt lot, about 40 spaces, is $22,000 to $52,000 to tear out, haul and recycle. Curbs, islands and light bases add to that. Disposal is a pass-through at $40 to $90 a ton. Replacement is priced separately on the same proposal so you can see each piece."],
        ["Should I replace with asphalt or concrete?",
         "Asphalt is about half the cost to install, opens in a day or two, and needs a sealcoat every few years and a new surface in 15 to 20. Concrete costs more, needs about a week of cure before traffic, and then mostly gets left alone for 30 years. Heavy-truck lanes, dumpster pads and drainage swales should be concrete regardless. We price both ways on request."],
        ["Can you keep part of the lot open during the work?",
         "Yes. Almost every lot we do is phased. We split it into two or three sections, keep the entrance and the front rows open, and put down temporary striping so the open section works. Churches get cleared out for Sunday. Retail can be done overnight. Tell us how the property is used and the phasing plan is built around that."],
        ["How long does a parking lot replacement take?",
         "Removal on a 15,000 square foot lot is three to five working days across the phases. Base work is one to two days per phase. Asphalt is paved in a day per phase and open the next; concrete needs about seven days of cure before cars and longer before trucks. Plan on two to three weeks start to finish for asphalt and three to four for concrete, with part of the lot open the whole time."],
        ["Do you handle ADA stalls and striping?",
         "Yes. New lots get accessible stalls, access aisles, ramps and signage laid out to the current ADA standard, and we stripe stalls, arrows, fire lanes and no-parking zones. If the old lot was short on accessible spaces, replacing it is when that gets fixed. The count depends on total stalls, and we lay it out on the phasing plan so you can see it before we pour."],
        ["Is the old asphalt recycled?",
         "Yes. Asphalt comes out as millings or broken slab and goes back to the plant or a recycler, where it becomes new mix or base material. Clean concrete goes to a crusher and comes back as base rock. Both are cheaper per ton than a landfill, and both are billed as pass-through on the invoice with the tickets attached."],
        ["Are you insured for commercial work?",
         "Yes. We carry general liability with umbrella coverage and workers' compensation, and every subcontractor on the job has a certificate of insurance on file with us before they start. We'll send certificates naming your property or management company as additional insured before mobilization. Licensed and insured, and the paperwork is ready when you ask."],
        ["Do you do parking lots in Jefferson City, Fulton and Moberly?",
         "Yes. Lot work travels well because the job is large enough to cover the mobilization. We regularly work in Jefferson City, Fulton, Moberly, Fayette, Boonville and Ashland, and anywhere else in Mid-Missouri within about 45 minutes of Columbia. Farther out is fine for a lot of this size."],
    ],
)

for name, spec in [("concrete-removal.json", concrete_removal), ("concrete-parking-lot.json", parking_lot)]:
    json.dump(spec, open(f"{D}/{name}", "w"), indent=1, ensure_ascii=False)
    words = len(__import__("re").sub(r"<[^>]+>", " ", spec["body"] + " ".join(a for _, a in spec["faqs"])).split())
    print(name, "words", words)
