$ErrorActionPreference = 'Stop'
$base = 'C:\Users\MRSEANNYAKUTIRA\Downloads\Zimflix_Launch_Site_Source_v1\ZIMFLIX_CONTENT_RESEARCH'
$series = @(
  @('Studio 263 Episode 1','szPwhi8OB_I','@studio2636','27:55','3 years ago','89,033','O','Studio 263'),
  @('Studio 263 Epi4','ddf3698SnLk','@studio2636','23:18','2 years ago','31,134','O','Studio 263'),
  @('Studio 263 epi36','UtZbneD_D5o','@studio2636','23:42','1 year ago','3,432','O','Studio 263'),
  @('Studio 263 Episode13','K2-K5Nr2u48','@studio2636','21:32','2 years ago','12,177','O','Studio 263'),
  @('ESTATE BLUES SEASON 16 EPISODE 1 FULL EPISODE','YArsQov7usw','@EstateBlues','22:32','4 years ago','1,404','O','Estate Blues'),
  @('Estate Blues Season 10 Episode 1','zCsekL2OFnc','@EstateBlues','25:04','6 years ago','4,066','O','Estate Blues'),
  @('Estate Blues Season 15 Episode 11 FULL EPISODE','NTyQQtAGS9Q','@EstateBlues','21:52','4 years ago','285','O','Estate Blues'),
  @('ESTATE BLUES S16 EPISODE 10 FULL EPISODE','DZGooe3aMuI','@EstateBlues','22:55','4 years ago','469','O','Estate Blues'),
  @('Estate Blues Trailer','Gj6R9ebw414','@EstateBlues','1:01','4 years ago','536','O','Estate Blues'),
  @('#WENERA','VfD2MEoWXpI','@zbcentertainment','0:51','8 years ago','7,384','O','Wenera'),
  @('#WENERA brand new season','Csly1FKPlrY','@zbcentertainment','1:09','9 years ago','17,769','O','Wenera'),
  @('#WENERA','FRE1EayHz_E','@zbcentertainment','1:04','8 years ago','5,123','O','Wenera'),
  @('A rebranded Viva Wenera coming soon on ZBC-TV','EP1HcEWJA1o','@zbcentertainment','4:16','5 years ago','1,391','O','Viva Wenera'),
  @('Tsotsi vs Humba Wenera Compilation | Wenera Tv Drama','sJ9SheuvQ3c','@Zolile_Makeleni','1:03:29','4 years ago','26,192','T','Wenera'),
  @('Chipo the Gift Episode 1','F3wz5-sal1I','@rooftoppromotions6150','26:28','6 years ago','75,289','O','Chipo the Gift'),
  @('Miyedzo Chipo The Gift Season 2 Omnibus Edition Ep 1 3','cWehC7YQr9E','@CREATIVENATIVE-n1i','1:10:26','3 months ago','35,026','O','Chipo the Gift'),
  @('Makaro Chipo The Gift Omnibus Ep 4 6','KEnS478N2cE','@CREATIVENATIVE-n1i','1:13:30','3 months ago','26,076','O','Chipo the Gift'),
  @('NHARO Chipo the Gift Season 3 Omnibus Edition Ep 1 3','B5qTx7I18wk','@CREATIVENATIVE-n1i','1:12:46','2 months ago','27,657','O','Chipo the Gift'),
  @('NDAMBAKUUDZWA Chipo the Gift Season 3 Omnibus Edition Episodes 10 13','rrzDuOWfyu0','@CREATIVENATIVE-n1i','1:27:28','2 months ago','45,164','O','Chipo the Gift'),
  @('KUBENGENUKA Chipo the Gift Season 4 Omnibus Edition Episodes 1 3','-hn6TOrLSCk','@CREATIVENATIVE-n1i','1:11:09','1 month ago','21,378','O','Chipo the Gift'),
  @('3KtvZim - Tangled S3 21 November 2022','DHBIs1uA40A','@3ktvzim98','1:30','4 years ago','390','O','Tangled'),
  @('3Ktv - Tangled S1 Episode 18','_MGh_oIWZ94','@3ktvzim98','0:58','4 years ago','1,584','O','Tangled'),
  @('3Ktv - Tangled Season 1 Episode 12','CFVeklC3zgU','@3ktvzim98','0:46','4 years ago','2,817','O','Tangled'),
  @('3KtvZim - Jangano May 2023','QdqmqKvgDXE','@3ktvzim98','0:38','3 years ago','160','O','Jangano'),
  @('Becoming Imbokodo | Episode 7','VmZtzqCiNEA','@supersport','26:33','7 years ago','1,713','O','Imbokodo'),
  @('Wadiwa Wepa Moyo S2 Ep 9','a0TWXkIixoA','@collegecentral.youtube','31:41','4 years ago','564,652','O','Wadiwa Wepa Moyo'),
  @('IHLAZO | Series | Episode 2','eOrL4vUeaHU','@AmplifyingGirlsVoicesTV','22:18','3 years ago','862,676','O','Ihlazo'),
  @('TSANO neMUKWASHA episode 1 | Zimbabwean drama 2026 | FULL MOVIE','cHb0LAQwU2o','@slimazprotv','1:23:26','8 months ago','159,963','O','Tsano neMukwasha'),
  @('I STORY YISO #byo_drama #ndebele_movie','Jn9dWFNohSQ','@ezakithitv2968','1:19:39','1 year ago','58,177','O','I Story Yiso')
)
$podcasts = @(
  @('Chipo Chung, Actor and Activist In Conversation With Trevor','IZWhGeuwbPo','@InConversationwithTrevor','1:11:33','1 month ago','14,399','O','In Conversation with Trevor'),
  @('Professor Lovemore Madhuku,President of National Constitutional Assembly In Conversation With Trevor','lcHjETTKEDI','@InConversationwithTrevor','1:12:40','7 months ago','74,898','O','In Conversation with Trevor'),
  @('Understanding Grief & Healing with Tafadzwa Meki, Perinatal Psychologist, on In Season with Trevor','-d2riyHalCk','@InConversationwithTrevor','53:54','2 weeks ago','1,829','O','In Conversation with Trevor'),
  @('Rachel Nyaradzo Adams, Courage Coach In Conversation With Trevor','dn0lcnicI7s','@InConversationwithTrevor','1:15:37','4 months ago','5,868','O','In Conversation with Trevor'),
  @('Ralph Mupita, President & CEO of MTN In Conversation with Trevor','nRUbV-QaNoE','@InConversationwithTrevor','1:10:33','1 year ago','26,869','O','In Conversation with Trevor'),
  @('Nicholas Vingirai, Astute Banker and Serial Entrepreneur In Conversation With Trevor Part 1','kZAQAw8PXJQ','@InConversationwithTrevor','59:38','7 months ago','32,082','O','In Conversation with Trevor'),
  @('HIS FRIEND TARGETS HER :TINASHE MUGABE DNA SHOW S22 EP31','6Z6nfwxgKHA','@theclosurednashow','1:06:23','19 hours ago','42,420','O','The Closure DNA Show'),
  @('SHE DATED TWO BROTHERS: TINASHE MUGABE DNA DOCUMENTARY','YIp2ZOdFI0s','@theclosurednashow','1:11:05','4 days ago','175,413','O','The Closure DNA Show'),
  @('NOT 1, NOT 2, BUT 4 BOYFRIENDS:TINASHE MUGABE DNA SHOW S22 EP30','u3znPW4UF6I','@theclosurednashow','47:43','2 days ago','100,850','O','The Closure DNA Show'),
  @('AFFAIR WITH CONSEQUENCES! TINASHE MUGABE DNA SHOW S22 EP29','fuZ5wsbew7E','@theclosurednashow','42:37','7 days ago','124,901','O','The Closure DNA Show'),
  @('THE DEVIL IN MY LIFE: TINASHE MUGABE DNA SHOW S22 EP23','RjYKrRbXSbg','@theclosurednashow','59:25','3 weeks ago','165,022','O','The Closure DNA Show'),
  @('THE PAST COMES KNOCKING: TINASHE MUGABE DNA SHOW S22 EP26','HRqK8XS6pgA','@theclosurednashow','53:11','2 weeks ago','151,744','O','The Closure DNA Show'),
  @('Tanaka from Kim and Tanaka Speaks on How Hard Life was in South Africa','zRnvSyH7x7s','Kelvin Birioti and kim and tanaka','42:15','2 months ago','111,697','T','Kim and Tanaka podcast'),
  @('Untold truths of Living Abroad as a Zimbabwean | Tafadzwa Speaks Podcast','r9cCd8mKjf8','@TafadzwaSpeaks','40:34','9 months ago','16,055','O','Tafadzwa Speaks Podcast'),
  @('Is there Racism in Zimbabwe? How the Media Misrepresents Africa... Episode 33','6fVHkdC8lwI','@UncorkandWinePodcast','43:25','8 months ago','2,614','O','Uncork and Wine Podcast'),
  @('Zimbabwean spiritualist explains how people use rituals to become wealthy - Commander Ibrahim','1elE7s9LVXU','@TafadzwaSpeaks','13:36','1 month ago','157,780','O','Tafadzwa Speaks Podcast'),
  @('Commander Ibrahim: Breaking Curses | Witchcraft | ukuThwala | Good & Bad Power','PFOco3Xvlto','@ThePenuelShow','1:07:50','2 months ago','1,072,986','O','The Penuel Show'),
  @('What Does It Really Take to Grow Zimbabwe? | Blue Conversations EP01','6zakZk6N-eE','@stanbicbankzim','33:59','2 months ago','10,243','O','Blue Conversations (Stanbic Bank)'),
  @('Lorraine Guyo on Online Bullying, Marriage Pressure and knowing your worth.. EP 35','1N7YP8m6H1w','@UncorkandWinePodcast','44:53','6 months ago','7,555','O','Uncork and Wine Podcast')
)
$comedy = @(
  @('MaVisitors','i0m61vtd8gI','@chikocho1985','4:14','9 years ago','321,444','O','Madam Boss'),
  @('Dudzai Dudzai how many times did I call you','x1q0Uk-mrAU','@chikocho1985','3:45','8 years ago','220,063','O','Madam Boss'),
  @('Madamboss: Do you remember kuti Mhofela ndivo vari behind kupenga kwa Dudzai,Madamboss and Tyra','cjSBLdfF1HU','@chikocho1985','0:26','7 years ago','39,959','O','Madam Boss'),
  @('Madamboss: Keeping up with the Chikocho ft Sekuru Gudo','mc5q9ZFxbqs','@chikocho1985','46:55','6 years ago','12,500','O','Madam Boss'),
  @('Best of Mc Exodus and Madam Boss Comedy','7D26nkE1hEA','@mcexoduscomedy','21:04','3 months ago','13,690','T','Madam Boss'),
  @('Asi Peter atoriwo ne Jelous','iTGN0z3oH3Q','@LorraineGuyo','2:19','2 years ago','24,563','O','Lorraine Guyo'),
  @('Who is wrong? Lorraine or Peter ?','zq8cPT0Miik','@LorraineGuyo','3:17','1 year ago','27,194','O','Lorraine Guyo'),
  @('Kumitiswa @Comicelder , Sosora, @MbuyaVaPiyasoni & @LorraineGuyo','pE6EqbpoAjk','@LorraineGuyo','4:55','2 years ago','53,848','O','Lorraine Guyo'),
  @('Kwenyu muchiri kupfugama here? Lorraine Guyo get Peter Moyo','HEUglvBIcug','@LorraineGuyo','1:44','3 years ago','53,125','O','Lorraine Guyo'),
  @('Baba Rejo','a5p8WAEl-jk','@Comicelder','4:53','11 months ago','115,611','O','Comic Elder'),
  @('DAYLIGHT ROBBERY','Fkhm2UByaAA','@Comicelder','3:52','3 months ago','53,926','O','Comic Elder'),
  @('UKUDA KUONA ANI?','T2Ll9YI_5Ls','@Comicelder','4:13','2 years ago','140,712','O','Comic Elder'),
  @('Comic Elder - Sekuru (All Parts)','HyjvC4I6nQ0','@ZimstarsChannel','18:29','10 months ago','73,306','T','Comic Elder'),
  @('Mai Titi','pvrJbPOiuHg','@TgeeMedia','2:41','9 years ago','21,528','T','Mai Titi'),
  @('Mai Titi gives advice on drink driving and gender based violence','gxAWgl-rP1k','@NehandaTV','3:14','7 years ago','728','T','Mai Titi'),
  @('Mai Titi Shows Off New Body and Cost Of Surgery','OZQU33eIc1o','@GossipNationZim','3:13','9 months ago','3,236','T','Mai Titi'),
  @('Learnmore Jonasi | ALL Performances | AGT 2024','KeGUu24tjEs','@AGT','29:12','2 years ago','1,976,515','T','Learnmore Jonasi'),
  @('Its Tough Being A Zimbabwean In South Africa | Learnmore Jonasi','HA_1YqWc45g','@learnmorejonasi','2:21','5 years ago','50,479','O','Learnmore Jonasi'),
  @('Gringo - Classic Zimbabwean Comedy 1','YQIYE-vHmfQ','@LivingZimbabwe','9:57','17 years ago','828,541','T','Gringo'),
  @('Gringo - Classic Zimbabwean Comedy 2','yEle1jioGk8','@LivingZimbabwe','9:08','16 years ago','464,236','T','Gringo'),
  @('hatidye mavegi isu (Zim Comedy)','6lOIdxr8vww','@vivaafricatv5289','2:01','6 years ago','1,441','T','Teemak')
)
function Export-Block($items, $contentType, $category, $genre, $startNum, $prefix, $fileName) {
  $out = New-Object System.Collections.Generic.List[object]
  $n = $startNum
  foreach ($r in $items) {
    $handle = $r[2]
    $isAt = $handle.StartsWith('@')
    $chanUrl = if ($isAt) { 'https://www.youtube.com/' + $handle } else { '' }
    $flag = $r[6]
    $access = switch ($flag) { 'O' { 'official_youtube_video' } 'T' { 'youtube_public_third_party' } default { 'collaborator_channel' } }
    $lic = if ($flag -eq 'O') { 'not_licensed_embed_candidate_only' } else { 'no_permission_confirmed_third_party' }
    $ver = if ($isAt) { 'HIGH' } else { 'MEDIUM' }
    $out.Add([PSCustomObject][ordered]@{
      content_id = ('{0}-{1:D3}' -f $prefix, $n)
      title = $r[0]; original_title = ''; content_type = $contentType; category = $category; genre = $genre
      description = ''; language = ''; country = 'Zimbabwe'; release_year = ''; release_date = ''
      duration = $r[3]; season_count = ''; episode_count = ''
      creator_or_artist = ''; production_company = ''; publisher = ''
      platform = 'YouTube'; direct_access_url = ('https://www.youtube.com/watch?v=' + $r[1])
      youtube_video_id = $r[1]; youtube_channel = $handle; youtube_channel_url = $chanUrl
      thumbnail_url = ('https://i.ytimg.com/vi/' + $r[1] + '/hqdefault.jpg'); local_thumbnail_path = ''
      access_type = $access; availability_status = 'available_observed'
      free_or_paid = 'free'; login_required = 'no'; embed_supported = 'unknown'
      licensing_status = $lic; rights_holder = ''; rights_contact_url = ''
      source_url = if ($chanUrl) { $chanUrl } else { 'https://www.youtube.com/watch?v=' + $r[1] }
      research_date = '2026-12-17'; verification_status = $ver
      notes = ('Group: ' + $r[7] + '; YouTube search metadata 2026-12-17; ' + $r[5] + ' views; published ' + $r[4] + ' (relative).')
    })
    $n++
  }
  $out | Export-Csv -Path (Join-Path $base ('DATABASE\_fragments\' + $fileName)) -NoTypeInformation -Encoding UTF8
  Write-Output ('WROTE ' + $fileName + ' rows=' + $out.Count)
}
Export-Block $series 'series_episode' 'Series' '' 1 'ZF-SER' 'content_series.csv'
Export-Block $podcasts 'podcast_episode' 'Podcasts' 'Talk/Interview' 1 'ZF-POD' 'content_podcasts.csv'
Export-Block $comedy 'comedy_video' 'Comedy & Digital' 'Comedy' 1 'ZF-COM' 'content_comedy.csv'
