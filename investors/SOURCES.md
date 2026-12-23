# Investor import sources (from Manny, Nov 12 2026)
- [x] airtable1: https://airtable.com/appXJdMe8st7T8K7q/shrSPNzYoSRhJBCbv/tbl216CjzNssfsDpB  -> airtable1.txt (106)
- [ ] gsheet 750+: https://docs.google.com/spreadsheets/d/1VVr-z3ujLzWZGHX3-3C9C9dBVtnjALa3_cr1xGlDPmE  (export?format=csv works in-browser)
- [ ] folk Seed & Series A US: https://app.folk.app/shared/Seed-and-Series-A-US-VC%27s-b6PIuvmTQF7Mdj4sM4TM1wbsP69DwQP0
- [x] shai CSV (uploaded) -> /mnt/user-data/uploads/a667cf91-...csv (987, no websites)
- [ ] folk All companies: https://app.folk.app/shared/All-companies-2mideB7XWyZzKRCr0w0Ydw6TZsu2ekkB
- [ ] airtable2: https://airtable.com/appLi1yNqogms6CJS/shrWa2dHIwRjTTKwF/tblafXgz5pMd7w3Mn/viwg5FrKTjsTjlB3e
- [ ] airtable3: https://airtable.com/appYlRDIZLwvRPsRh/shrkohpeE2AO2ldeq/tbl5Q8N7NuW22z5Bt
- [ ] mapofthemoney.com
- [ ] folk India: https://app.folk.app/shared/VC-investing-in-India-YM4App0M23dLbYAocwPY3gMRPHR8VXkX
- [ ] airtable4: https://airtable.com/apph9tTMHZwV2BwWX/shrSHRMum8oJmDjFJ/tblQIsXHKoY0EtXO7
- [x] euro CSV (uploaded) -> euro.csv (987 firms)
- [ ] folk French VCs: https://app.folk.app/shared/French-VC%27s-mD2puZZ9RyakVW7ATq6VaFaFme7Cjjf9
Removed by request: Rev1 Ventures, JumpStart Ventures (keep excluded from feed).
- [ ] airtable5: https://airtable.com/apph9tTMHZwV2BwWX/shrpsT1Tj9VtmdY7d/tblQIsXHKoY0EtXO7
- (folk All companies was sent twice; same list)
- [ ] airtable6: https://airtable.com/appytsOoxXWmjvQ2R/shrzWIHSoK0gvE82D/tble9siT6RDtZNc39
- [x] airtable7 (Apollo people export; only 30 rows were investor firms with matching sites) ->src_at7.txt: https://airtable.com/app3iFeihxOixsUlf/shruI4jrfruuYyT87/tblVgubAZM7rDibub
- [x] airtable8 (angels' employers, not investors; 4 firms kept) ->src_at8.txt: https://airtable.com/app3iFeihxOixsUlf/shrhhH3j52CyXkIP9/tblpqS8tBdY8kzmxX
RULE (Manny): only include investors with at least one contact: website, LinkedIn or email.
- [x] folk All accelerators (200 with location; ~1,700 LinkedIn-only rows had no location) ->src_folk_accel.txt: https://app.folk.app/shared/All-accelerators-rw0kuUNqtzl6j6dDQquoZTYF6MFKIQHo
- [x] folk All Climate VCs (261 with location) ->src_folk_climate.txt: https://app.folk.app/shared/All-Climate-VC%27s-FO6SqW28YRiyTptlKjKZsP1LQ3bsm9kN
- [x] json.txt upload: Hello Tomorrow sheet stub (header only); points to newer mapping https://airtable.com/appFxN1Q3h3pa9sy9/shrhgtNJtAxcOyr32 (airtable9)
- [x] airtable9 Hello Tomorrow deep tech: 641 new with country ->src_hellotomorrow.txt (rows whose country didn't scrape were skipped)
- [-] mapofthemoney.com: Singapore investor map graphic, no structured contacts; skipped
- [x] Colaeb Investor Directory CSV (uploaded 2026-12-22, 20,733 rows) -> 12,134 added directly to both feeds (4,189 duplicates of existing map/CMS firms, 2,151 with no website/LinkedIn, 2,259 with no location skipped). No profile pages created. Sources/licence: Fundraising Fox Open Dataset (v2026-11), CC BY 4.0 https://creativecommons.org/licenses/by/4.0/; VC List (vclist.org); analysis of SEC Form ADV filings by Yantacaw Capital. Attribution required on the page.
- [x] Colaeb_Investor_Database_v3.xlsx (uploaded 2026-12-22; SEC Form ADV adviser rosters Dec 2026 + Form D 2024Q4-2026Q3). Investors tab only (10,039 VC/PE firms): 2,284 added; 2,779 duplicates, 3,798 without website/LinkedIn, 942 SPV-only names, 236 without location skipped. Hedge/real-estate tab and fund-vehicle tab not imported. Phones, emails and named people not published. SEC data is public domain.
- [x] Colaeb_Investor_Database_v4.xlsx (uploaded 2026-12-22; superset of v3 plus SBA SBIC directory and non-SEC registers). Investors tab only (10,929 firms): 8 added; 5,089 duplicates of firms already on the map, 3,951 without website/LinkedIn, 707 non-SEC rows without contact, 942 SPV-only names, 232 without location skipped. Non-SEC additions from Securities Commission Malaysia VC list, ESMA EuVECA register (source: ESMA; no endorsement implied). Other private funds, fund filings and UK register tabs not imported. Phones, emails and named people not published.
