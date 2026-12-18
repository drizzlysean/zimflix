$ErrorActionPreference = 'Stop'
$base = 'C:\Users\MRSEANNYAKUTIRA\Downloads\Zimflix_Launch_Site_Source_v1\ZIMFLIX_CONTENT_RESEARCH'
# name|stage|category|bio|profession|genre|ytHandleOrName|instagram|facebook|tiktok|website|imageUrl|imageSource|imageRights|verification
$rows = @(
 @('Wallace Chirumiko','Winky D','Musicians','Zimbabwean reggae-dancehall artist popularly known as "The Big Man" or Gafa; his music provides social commentary about Zimbabwean society. (Wikipedia)','Musician','Reggae-dancehall','@winkydglobal','','','','','https://upload.wikimedia.org/wikipedia/commons/2/27/Winky_D.jpg','Wikipedia/Wikimedia Commons','Wikimedia Commons image; verify individual licence before commercial use','HIGH'),
 @('Mukudzeyi Mukombe','Jah Prayzah','Musicians','Zimbabwean contemporary musician and lead member of the band Third Generation, known as "Masoja". (Wikipedia)','Musician','Afro-fusion','@jahprayzah','','','','','','','','','HIGH'),
 @('Mukudzei Modecay Chitsama','Holy Ten','Musicians','Zimbabwean hip-hop artist, songwriter and music producer, nicknamed "Mujaya" or "Ba Ju". (Wikipedia)','Musician','Zim Hip Hop','@holyten','','','','','','','','','HIGH'),
 @('Oliver Mtukudzi','Tuku','Musicians','Zimbabwean musician, businessman, philanthropist, human rights activist and UNICEF Goodwill Ambassador for Southern Africa (1952-2019). (Wikipedia)','Musician','Tuku music','Oliver Mtukudzi','','','','','https://upload.wikimedia.org/wikipedia/commons/1/16/Oliver_Mtukudzi.jpg','Wikipedia/Wikimedia Commons','Wikimedia Commons image; verify individual licence before commercial use','HIGH'),
 @('Alick Macheso','Alick Macheso','Musicians','Zimbabwean sungura musician and band leader; YouTube channel @alickmacheso287 observed 2026-12-17.','Musician','Sungura','@alickmacheso287','','','','','','','','','HIGH'),
 @('Ammara Brown','Ammara Brown','Musicians','Zimbabwean Afro-pop singer; YouTube channel @AmmaraBrown observed 2026-12-17.','Musician','Afro-pop','@AmmaraBrown','','','','','','','','','HIGH'),
 @('Feli Nandi','Feli Nandi','Musicians','Zimbabwean Afro-soul singer; YouTube channel @FELINANDI observed 2026-12-17.','Musician','Afro-soul','@FELINANDI','','','','','','','','','HIGH'),
 @('Tocky Vibes','Tocky Vibes','Musicians','Zimbabwean Zimdancehall artist; YouTube channel "Tocky Vibes" observed 2026-12-17.','Musician','Zimdancehall','Tocky Vibes','','','','','','','','','MEDIUM'),
 @('Enzo Ishall','Enzo Ishall','Musicians','Zimbabwean Zimdancehall artist; YouTube channels include @enzoishallvivo414 and "Enzo Ishall" observed 2026-12-17.','Musician','Zimdancehall','@enzoishallvivo414','','','','','','','','','HIGH'),
 @('Freeman HKD','Freeman HKD','Musicians','Zimbabwean Zimdancehall artist; music videos observed on YouTube 2026-12-17 (channel handle not captured).','Musician','Zimdancehall','','','','','','','','','','MEDIUM'),
 @('Killer T','Killer T','Musicians','Zimbabwean Zimdancehall artist; YouTube channel @KillerTVEVO-km3jx observed 2026-12-17.','Musician','Zimdancehall','@KillerTVEVO-km3jx','','','','','','','','','HIGH'),
 @('Nutty O','Nutty O','Musicians','Zimbabwean dancehall artist; YouTube channel "Nutty O - ABX" observed 2026-12-17.','Musician','Dancehall/Afro-dancehall','Nutty O - ABX','','','','','','','','','MEDIUM'),
 @('ExQ','ExQ','Musicians','Zimbabwean urban grooves/Afro-pop artist; YouTube channel @ExQVEVO observed 2026-12-17.','Musician','Urban grooves/Afro-pop','@ExQVEVO','','','','','','','','','HIGH'),
 @('Takura','Takura','Musicians','Zimbabwean Afro-pop/hip-hop artist; YouTube channel @TakuraVEVO observed 2026-12-17.','Musician','Afro-pop/Hip hop','@TakuraVEVO','','','','','','','','','HIGH'),
 @('Saintfloew','SaintFloew','Musicians','Zimbabwean hip-hop artist; YouTube channel "SaintFloew" observed 2026-12-17.','Musician','Zim Hip Hop','SaintFloew','','','','','','','','','MEDIUM'),
 @('Gemma Griffiths','Gemma Griffiths','Musicians','Zimbabwean Afro-pop singer; YouTube channel "Gemma Griffiths" observed 2026-12-17.','Musician','Afro-pop','Gemma Griffiths','','','','','','','','','MEDIUM'),
 @('Master H','Master H','Musicians','Zimbabwean Zimdancehall artist; YouTube channel "Master H" observed 2026-12-17.','Musician','Zimdancehall','Master H','','','','','','','','','MEDIUM'),
 @('Seh Calaz','Seh Calaz','Musicians','Zimbabwean Zimdancehall artist; YouTube channel "Seh Calaz Music" observed 2026-12-17.','Musician','Zimdancehall','Seh Calaz Music','','','','','','','','','MEDIUM'),
 @('Poptain','Poptain','Musicians','Zimbabwean Afro-dancehall artist; YouTube channel "Poptain Yardbwoy" observed 2026-12-17.','Musician','Afro-dancehall','Poptain Yardbwoy','','','','','','','','','MEDIUM'),
 @('Qounfuzed','Qounfuzed','Musicians','Zimbabwean Afro-pop artist; YouTube channel "QOUNFUZED OFFICIAL" observed 2026-12-17.','Musician','Afro-pop/Zimdancehall','QOUNFUZED OFFICIAL','','','','','','','','','MEDIUM'),
 @('Baba Harare','Baba Harare','Musicians','Zimbabwean Afro-pop artist; YouTube channel "Baba Harare" observed 2026-12-17.','Musician','Afro-pop','Baba Harare','','','','','','','','','MEDIUM'),
 @('Bling4','Bling4','Musicians','Zimbabwean hip-hop artist; YouTube channel "Bling4" observed 2026-12-17.','Musician','Zim Hip Hop','Bling4','','','','','','','','','MEDIUM'),
 @('Sandra Ndebele','Sandra Ndebele','Musicians','Zimbabwean musician and performer; credited on Freeman HKD and Sandra Ndebele''s "Iparty" official video (YouTube metadata 2026-12-17).','Musician','Afro-pop','','','','','','','','','','MEDIUM'),
 @('Mambo Dhuterere','Mambo Dhuterere','Musicians','Zimbabwean gospel artist; credited on "Reurura" with Seh Calaz (YouTube metadata 2026-12-17).','Musician','Gospel','','','','','','','','','','MEDIUM'),
 @('Voltz JT','Voltz JT','Musicians','Zimbabwean hip-hop artist; YouTube channel "Voltz JT" observed 2026-12-17.','Musician','Zim Hip Hop','Voltz JT','','','','','','','','','MEDIUM'),
 @('Oriyano','Oriyano','Musicians','Zimbabwean artist; YouTube channel @Oriyanozw observed 2026-12-17.','Musician','','@Oriyanozw','','','','','','','','','HIGH'),
 @('Atenda Chinx','Atenda Chinx','Musicians','Zimbabwean artist; YouTube channel "Atenda Chinx" observed 2026-12-17.','Musician','','Atenda Chinx','','','','','','','','','MEDIUM'),
 @('Imvi','Imvi','Musicians','Zimbabwean artist; YouTube channel "imvi" observed 2026-12-17.','Musician','','imvi','','','','','','','','','MEDIUM'),
 @('Tytan','Tytan','Musicians','Zimbabwean artist; credited on Ammara Brown and Tytan''s "Mukoko" official video (YouTube metadata 2026-12-17).','Musician','','','','','','','','','','','MEDIUM'),
 @('Tsitsi Dangarembga','Tsitsi Dangarembga','Actors & Film','Zimbabwean novelist, playwright and filmmaker; directed Everyone''s Child (1995) and founded the International Images Film Festival for Women; Booker-shortlisted author. (Wikipedia)','Author/Filmmaker','','','','','','https://upload.wikimedia.org/wikipedia/commons/6/6e/Tsitsi_Dangarembga_2006-11.jpg','Wikipedia/Wikimedia Commons','Wikimedia Commons image; verify individual licence before commercial use','HIGH'),
 @('Munya Chidzonga','Munya Chidzonga','Actors & Film','Zimbabwean actor who rose to prominence on Big Brother Africa in 2008 (third place) and 2010 (runner-up). (Wikipedia)','Actor','','','','','','','','','','HIGH'),
 @('Tongayi Chirisa','Tongayi Chirisa','Actors & Film','Zimbabwean actor and singer known for NBC''s Crusoe, The Jim Gaffigan Show, Mr. Bones 2 and Transformers: Rise of the Beasts. (Wikipedia)','Actor/Singer','','','','','','','','','','HIGH'),
 @('Lucian Msamati','Lucian Msamati','Actors & Film','British-Zimbabwean actor, director, producer and writer known for Game of Thrones, Gangs of London and Conclave. (Wikipedia)','Actor','','','','','','https://upload.wikimedia.org/wikipedia/commons/a/a4/Lucian_Msamati_%282010%29_headshot.jpg','Wikipedia/Wikimedia Commons','Wikimedia Commons image; verify individual licence before commercial use','HIGH'),
 @('Godwin Mawuru','Godwin Mawuru','Actors & Film','Zimbabwean film director (Neria). (Wikipedia)','Director','','','','','','','','','','HIGH'),
 @('Michael Raeburn','Michael Raeburn','Actors & Film','Zimbabwean filmmaker; wrote and directed Jit (1990). (Wikipedia)','Director','','','','','','','','','','HIGH'),
 @('Ingrid Sinclair','Ingrid Sinclair','Actors & Film','Director of Flame (1996). (Wikipedia)','Director','','','','','','','','','','HIGH'),
 @('Joe Njagu','Joe Njagu','Actors & Film','Zimbabwean filmmaker associated with Tete B (2018) and Ngoda (2023). (Wikipedia page exists)','Filmmaker','','','','','','','','','','HIGH'),
 @('Tomas Brickhill','Tomas Brickhill','Actors & Film','Writer and director of Cook Off (2017). (Wikipedia)','Director','','','','','','','','','','HIGH'),
 @('Sydney Taivavashe','Sydney Taivavashe','Actors & Film','Writer and director of Gonarezhou (2019). (Wikipedia)','Director','','','','','','','','','','HIGH'),
 @('Rumbi Katedza','Rumbi Katedza','Actors & Film','Zimbabwean film director; listed on Wikipedia''s Cinema of Zimbabwe page.','Director','','','','','','','','','','MEDIUM'),
 @('Leroy Gopal','Leroy Gopal','Actors & Film','Zimbabwean actor; lead role in Yellow Card (2000). (Wikipedia)','Actor','','','','','','','','','','HIGH'),
 @('John Riber','John Riber','Actors & Film','Director of Yellow Card (2000). (Wikipedia)','Director','','','','','','','','','','HIGH'),
 @('Chipo Chung','Chipo Chung','Actors & Film','Zimbabwean actor and activist; interviewed on In Conversation with Trevor (YouTube, observed 2026-12-17).','Actor','','','','','','','','','','MEDIUM'),
 @('Sibongile Mlambo','Sibongile Mlambo','Actors & Film','Zimbabwean actress; listed among Zimbabwean actresses on Wikipedia''s Cinema of Zimbabwe page.','Actor','','','','','','','','','','MEDIUM'),
 @('Cont Mhlanga','Cont Mhlanga','Actors & Film','Zimbabwean playwright and actor; listed among Zimbabwean actors on Wikipedia''s Cinema of Zimbabwe page.','Playwright/Actor','','','','','','','','','','MEDIUM'),
 @('Kubi Indi','Kubi Indi','Actors & Film','Zimbabwean actress; listed on Wikipedia''s Cinema of Zimbabwe page.','Actor','','','','','','','','','','MEDIUM'),
 @('John Indi','John Indi','Actors & Film','Zimbabwean actor; listed on Wikipedia''s Cinema of Zimbabwe page.','Actor','','','','','','','','','','MEDIUM'),
 @('Tawanda Manyimo','Tawanda Manyimo','Actors & Film','Zimbabwean actor; listed on Wikipedia''s Cinema of Zimbabwe page.','Actor','','','','','','','','','','MEDIUM'),
 @('Edgar Langeveldt','Edgar Langeveldt','Actors & Film','Zimbabwean actor; listed on Wikipedia''s Cinema of Zimbabwe page.','Actor','','','','','','','','','','MEDIUM'),
 @('Tarisai Cleopatra Munetsiwa','Madam Boss','Creators & Comedians','Zimbabwean comedian, socialite, music artist and actress. (Wikipedia)','Comedian/Actress','Comedy','@chikocho1985','','','','','','','','','HIGH'),
 @('Lorraine Guyo','Lorraine Guyo','Creators & Comedians','Zimbabwean comedian and digital creator; YouTube channel @LorraineGuyo observed 2026-12-17.','Comedian','Comedy','@LorraineGuyo','','','','','','','','','HIGH'),
 @('Comic Elder','Comic Elder','Creators & Comedians','Zimbabwean comedian; YouTube channel @Comicelder observed 2026-12-17.','Comedian','Comedy','@Comicelder','','','','','','','','','HIGH'),
 @('Learnmore Jonasi','Learnmore Jonasi','Creators & Comedians','Zimbabwean stand-up comedian; YouTube channel @learnmorejonasi; AGT 2024 performances observed 2026-12-17.','Comedian','Stand-up comedy','@learnmorejonasi','','','','','','','','','HIGH'),
 @('Teemak','Teemak','Creators & Comedians','Zimbabwean comedian; YouTube channel "Teemak" observed 2026-12-17.','Comedian','Comedy','Teemak','','','','','','','','','MEDIUM'),
 @('Gringo','Gringo','Creators & Comedians','Zimbabwean comedian/actor; classic comedy observed on Living Zimbabwe''s YouTube channel 2026-12-17.','Comedian/Actor','Comedy','','','','','','','','','','MEDIUM'),
 @('Mc Exodus','Mc Exodus','Creators & Comedians','Zimbabwean comedian; YouTube channel @mcexoduscomedy observed 2026-12-17.','Comedian','Comedy','@mcexoduscomedy','','','','','','','','','HIGH'),
 @('Mai Titi','Mai Titi','Creators & Comedians','Zimbabwean comedian and socialite; no official YouTube channel verified in this research pass (only third-party clips observed 2026-12-17).','Comedian/Socialite','Comedy','','','','','','','','','','MEDIUM'),
 @('Trevor Ncube','Trevor Ncube','Podcasters & Presenters','Zimbabwean media entrepreneur and host of In Conversation with Trevor; programme channel @InConversationwithTrevor observed 2026-12-17.','Publisher/Host','Talk/Interview','@InConversationwithTrevor','','','','','','','','','HIGH'),
 @('Tafadzwa Speaks','Tafadzwa Speaks','Podcasters & Presenters','Zimbabwean podcast host; YouTube channel @TafadzwaSpeaks observed 2026-12-17.','Podcast host','Talk/Interview','@TafadzwaSpeaks','','','','','','','','','HIGH')
)
$out = New-Object System.Collections.Generic.List[object]
$n = 1
foreach ($r in $rows) {
  $handle = $r[6]
  $isAt = $handle.StartsWith('@')
  $out.Add([PSCustomObject][ordered]@{
    personality_id = ('ZF-PER-{0:D3}' -f $n)
    professional_name = $r[0]; stage_name = $r[1]; category = $r[2]; biography = $r[3]
    profession = $r[4]; primary_genre = $r[5]
    official_youtube_channel = $handle; youtube_url = if ($isAt) { 'https://www.youtube.com/' + $handle } else { '' }
    instagram_url = $r[7]; facebook_url = $r[8]; tiktok_url = $r[9]; website_url = $r[10]
    profile_image_url = $r[11]; local_image_path = ''; channel_banner_url = ''
    image_source = $r[12]; image_rights_status = $r[13]; verification_status = $r[14]
  })
  $n++
}
$out | Export-Csv -Path (Join-Path $base 'DATABASE\personalities.csv') -NoTypeInformation -Encoding UTF8
Write-Output ('WROTE personalities rows=' + $out.Count)
