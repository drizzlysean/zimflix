$ErrorActionPreference = 'Stop'
$base = 'C:\Users\MRSEANNYAKUTIRA\Downloads\Zimflix_Launch_Site_Source_v1\ZIMFLIX_CONTENT_RESEARCH'
$rows = @(
  @('Accidental Small House', 2018),
  @('Across the Grasslands', 2016),
  @('Aliens Beyond Boundaries', 2015),
  @('Always Take the Weather with You', 2004),
  @('The Assegai', 1982),
  @('Bag Rabvaruka: Trilogy', 2012),
  @('The Bicycle Thief', 2014),
  @('Bitter Pill', 2006),
  @('Botso', 2017),
  @('Chabvondoka', 2013),
  @('Chinhoyi 7', 2015),
  @('The Christening', 2014),
  @('City of Dreams', 2011),
  @('Consequences', 1987),
  @('Criminal on the Cross', 2010),
  @('Chlorophyll Universe 1', 2024),
  @('Dust and Fortunes', 2013),
  @('Death And Other Complications', 2018),
  @('Elements: Genesis 3-D', 2014),
  @('The Eye of Providence', 2012),
  @('Far From Yesterday', 2015),
  @('Fatima', 2015),
  @('Fate', 2015),
  @('The Gentleman', 2011),
  @('Gomorinoyera', 2014),
  @('Gringo, The Troublemaker', 2013),
  @('Heartless aka Chi Chi', 2011),
  @('Home Sweet Home', 2001),
  @('I Am the Future', 1993),
  @('I Can Hear Zimbabwe Calling', 1980),
  @('I Want a Wedding Dress', 2010),
  @('Jazz tales', 1997),
  @('Journey from the Jacarandas', 1997),
  @('Kare Kare Zvako: Mother''s Day', 2005),
  @('Kiriboni', 2013),
  @('The Kiss', 2010),
  @('Kushata Kwemoyo', 2017),
  @('Kutonga Kwaro Murudo', 2021),
  @('The Legend of the Sky Kingdom', 2004),
  @('Lobola', 2010),
  @('The Lost Letter', 2017),
  @('Marrying the Devil', 2014),
  @('Mayaya - The Seed of Corruption', 2014),
  @('MaZimba! Til His Wife Do Us Part', 2011),
  @('Moonlight Cross', 2014),
  @('Music for Stress', 2011),
  @('Music of the Spirits', 1989),
  @('Mind Games', 2017),
  @('Mbereko The Movie', 2021),
  @('Mirage', 2020),
  @('Ngoma Buntibe, Music of the Valley Tonga', 2000),
  @('No Way Out', 2016),
  @('Pamvura', 2005),
  @('Peretera Maneta (Spell My Name)', 2006),
  @('Playing Warriors', 2011),
  @('Riches', 2001),
  @('Room 203', 2013),
  @('Rent, P. Nkala', 2017),
  @('Sabhuku Vharazipi', 2012),
  @('Sabhuku Vharazipi 2', 2013),
  @('Seven', 2021),
  @('Shadow Weavers: The End Game', 2011),
  @('Shamwari', 1980),
  @('Shungu', 2007),
  @('Shungu Dzemoyo', 2013),
  @('Sores of Emmanuel', 2010),
  @('Still Life', 1999),
  @('Stay with Me', 2019),
  @('Tamba Wakachenjera', 2013),
  @('The Search', 2006),
  @('The Terrific Nights', 2007),
  @('That''s Me', 2001),
  @('Through the Night', 2013),
  @('Tides of Gold', 1998),
  @('Twisted', 2010),
  @('The Letter', 2019),
  @('Tiriparwendo', 2008),
  @('Thandie''s Diary', 2018),
  @('Two Dead Government Officials', 2020),
  @('The Unexpected', 2014),
  @('Varsity: Mirror of Personality', 2012),
  @('Village Secrets', 2019),
  @('You Owe Me', 2011),
  @('You Never Know (Valentines Breakfast)', 2018),
  @('Zambezi', 2013),
  @('Zimbabwe 2100', 2014),
  @('The Zimbabwean Marimba of Alport Mhlanga', 2000),
  @('Zvoitwasei', 2014)
)
$out = New-Object System.Collections.Generic.List[object]
$n = 20
foreach ($r in $rows) {
  $out.Add([PSCustomObject][ordered]@{
    content_id = ('ZF-FIL-{0:D3}' -f $n)
    title = $r[0]; original_title = ''; content_type = 'film'; category = 'Films'; genre = ''
    description = ''; language = ''; country = 'Zimbabwe'; release_year = [string]$r[1]; release_date = ''
    duration = ''; season_count = ''; episode_count = ''; creator_or_artist = ''; production_company = ''
    publisher = ''; platform = ''; direct_access_url = ''; youtube_video_id = ''; youtube_channel = ''
    youtube_channel_url = ''; thumbnail_url = ''; local_thumbnail_path = ''
    access_type = 'access_unavailable_or_unverified'; availability_status = 'unverified'
    free_or_paid = ''; login_required = ''; embed_supported = ''
    licensing_status = 'unknown_no_permission_confirmed'; rights_holder = ''; rights_contact_url = ''
    source_url = 'https://en.wikipedia.org/wiki/List_of_Zimbabwean_films'
    research_date = '2026-12-17'; verification_status = 'MEDIUM'
    notes = 'Wikipedia List of Zimbabwean films entry; year per list; access and rights details unverified.'
  })
  $n++
}
# Shaina: full movie found on Play Africa TV (YouTube) during series research.
$out.Add([PSCustomObject][ordered]@{
  content_id = ('ZF-FIL-{0:D3}' -f $n)
  title = 'Shaina'; original_title = ''; content_type = 'film'; category = 'Films'; genre = ''
  description = ''; language = ''; country = 'Zimbabwe'; release_year = '2020'; release_date = ''
  duration = '1:36:41'; season_count = ''; episode_count = ''; creator_or_artist = ''; production_company = ''
  publisher = ''; platform = 'YouTube'; direct_access_url = 'https://www.youtube.com/watch?v=p5650JIqNNc'; youtube_video_id = 'p5650JIqNNc'; youtube_channel = '@Playafricatv'
  youtube_channel_url = 'https://www.youtube.com/@Playafricatv'; thumbnail_url = 'https://i.ytimg.com/vi/p5650JIqNNc/hqdefault.jpg'; local_thumbnail_path = ''
  access_type = 'youtube_public_third_party'; availability_status = 'available_observed'
  free_or_paid = 'free'; login_required = 'no'; embed_supported = 'unknown'
  licensing_status = 'no_permission_confirmed_third_party'; rights_holder = ''; rights_contact_url = ''
  source_url = 'https://www.youtube.com/@Playafricatv'
  research_date = '2026-12-17'; verification_status = 'MEDIUM'
  notes = 'YouTube search metadata on 2026-12-17; 1,251,538 views; published 1 year ago (relative). Listed on Wikipedia film list as 2020. Third-party uploader; rights not confirmed.'
})
$out | Export-Csv -Path (Join-Path $base 'DATABASE\_fragments\content_films_2.csv') -NoTypeInformation -Encoding UTF8
Write-Output ('WROTE ' + $out.Count + ' film rows')
