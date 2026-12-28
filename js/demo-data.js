/* The invented flat: MES = places, ST = things, PRIM_S = prepared results for the sample pictures. */
/* ---------- izmisljeni stan: [sr, en] ---------- */
const MES={a:['Spavaća soba','Bedroom'],b:['Orman','Wardrobe','a'],c:['Gornja polica','Top shelf','b'],d:['Plavi kofer','Blue suitcase','c'],e:['Donja fioka','Bottom drawer','b'],f:['Dnevna soba','Living room'],g:['Polica za knjige','Bookcase','f'],h:['Red 1','Row 1','g'],i:['Red 2','Row 2','g'],j:['Komoda','Sideboard','f'],k:['Fioka sa dokumentima','Documents drawer','j'],l:['Kuhinja','Kitchen'],m:['Ormarić','Cupboard','l'],n:['Velika kutija','Big box','m'],o:['Kutija 1','Box 1','n'],p:['Kutija 2','Box 2','n'],q:['Hodnik','Hallway'],r:['Plakar','Closet','q'],s:['Kutija sa ukrasima','Decorations box','r'],t:['Ostava','Pantry'],z:['Kutija sa alatom','Toolbox','t']};
/* mesto, slika, kategorija, komada, naziv, opis, sinonimi, dana u nazad */
const ST=[
['d','zima',2,1,['Crna kožna tašna','Black leather bag'],['mala, zlatna kopča','small, gold clasp'],['torba torbica','handbag purse'],60],
['d','zima',0,1,['Zimski šal, sivi','Winter scarf, grey'],['pleten','knitted'],['marama','wool'],60],
['d','zima',0,1,['Zimska kapa, crvena','Winter hat, red'],['sa belom kićankom','with a white pompom'],['vunena','beanie'],60],
['d','zima',0,1,['Rukavice, braon','Gloves, brown'],['par, kožne','pair, leather'],['zimske','mittens'],60],
['d','zima',0,1,['Džemper, zeleni','Sweater, green'],['na pruge','striped'],['duks','jumper pullover'],60],
['e',0,12,1,['Kišobran, sklopivi','Folding umbrella'],['tamnoplavi','navy'],['kiša','rain'],20],
['e',0,6,1,['Ručni sat','Wristwatch'],['treba baterija','needs a battery'],['časovnik','clock'],140],
['h','red1',10,1,['Na Drini ćuprija – Ivo Andrić','The Bridge on the Drina – Ivo Andrić'],0,['roman','novel'],35],
['h','red1',10,1,['Prokleta avlija – Ivo Andrić','The Damned Yard – Ivo Andrić'],0,['roman','novel'],35],
['h','red1',10,1,['Rat i mir – Lav Tolstoj','War and Peace – Leo Tolstoy'],0,['roman','novel'],35],
['h','red1',10,1,['Zločin i kazna – Fjodor Dostojevski','Crime and Punishment – Fyodor Dostoevsky'],0,['roman','novel'],35],
['h','red1',10,1,['Ponos i predrasude – Džejn Ostin','Pride and Prejudice – Jane Austen'],0,['roman','novel'],35],
['h','red1',10,1,['Mali princ – Antoan de Sent Egziperi','The Little Prince – Antoine de Saint-Exupéry'],0,['bajka','tale'],35],
['h','red1',10,1,['Don Kihot – Migel de Servantes','Don Quixote – Miguel de Cervantes'],0,['roman','novel'],35],
['i','red2',10,1,['1984 – Džordž Orvel','1984 – George Orwell'],0,['roman','novel'],34],
['i','red2',10,1,['Hobit – Dž. R. R. Tolkin','The Hobbit – J. R. R. Tolkien'],0,['fantastika','fantasy'],34],
['i','red2',10,1,['Drakula – Brem Stoker','Dracula – Bram Stoker'],0,['roman','novel'],34],
['i','red2',10,1,['Ana Karenjina – Lav Tolstoj','Anna Karenina – Leo Tolstoy'],0,['roman','novel'],34],
['i','red2',10,1,['Alisa u Zemlji čuda – Luis Kerol','Alice in Wonderland – Lewis Carroll'],0,['bajka','tale'],34],
['i','red2',10,1,['Robinzon Kruso – Danijel Defo','Robinson Crusoe – Daniel Defoe'],0,['roman','novel'],34],
['k','dokumenta',3,1,['Ugovor o zakupu','Rental agreement'],['plava fascikla','blue folder'],['stan papiri','flat lease papers'],90],
['k','dokumenta',3,3,['Garantni list','Warranty card'],['narandžasta fascikla','orange folder'],['garancija račun','guarantee receipt'],90],
['k','dokumenta',3,1,['Uputstvo za veš-mašinu','Washing machine manual'],0,['priručnik','instructions guide'],90],
['o','kablovi',5,3,['Kabl USB-A – USB-C','USB-A – USB-C cable'],['beli, oko 1 m','white, about 1 m'],['punjač telefon','charger phone'],12],
['o','kablovi',5,1,['Kabl HDMI – HDMI','HDMI – HDMI cable'],['crni, oko 2 m','black, about 2 m'],['monitor televizor','monitor tv'],12],
['o','kablovi',5,1,['Punjač za laptop','Laptop charger'],['crni','black'],['adapter napajanje','adapter power'],12],
['p',0,4,1,['Stari telefon','Old phone'],['napukao ekran','cracked screen'],['mobilni','mobile'],12],
['p',0,4,1,['Slušalice, žične','Wired headphones'],['bele','white'],['bubice','earphones'],12],
['m',0,7,1,['Kalup za tortu','Cake tin'],['okrugli, 26 cm','round, 26 cm'],['pečenje pleh','baking pan'],48],
['s','ukrasi',9,5,['Novogodišnje kuglice','Christmas baubles'],['crvene, zlatna i zelena','red, gold and green'],['jelka nova godina ukrasi','tree ornaments'],330],
['s','ukrasi',9,1,['Zvezda za jelku','Tree-top star'],['zlatna','gold'],['nova godina','christmas'],330],
['s','ukrasi',9,1,['Lampice u boji','Coloured string lights'],['zeleni kabl','green cord'],['svetla jelka nova godina','christmas fairy lights'],330],
['r',0,1,1,['Gumene čizme','Rubber boots'],['zelene','green'],['kiša','wellies rain'],75],
['r',0,11,1,['Kutija sa starim razglednicama','Box of old postcards'],0,['uspomene pisma','memories letters'],200]];
/* primeri za slikanje */
const PRIM_S={
leto:[['Letnji kofer','Summer suitcase'],[[0,1,['Slamnati šešir','Straw hat'],['crvena traka','red ribbon'],['kapa plaža','beach'] ],[12,1,['Naočare za sunce','Sunglasses'],['crne','black'],['cvikeri leto','shades summer']],[7,1,['Peškir za plažu, plavi','Beach towel, blue'],['na pruge','striped'],['more leto','sea summer']],[1,1,['Papuče, crvene','Flip-flops, red'],['par','pair'],['japanke plaža','sandals beach']],[12,1,['Krema za sunčanje','Sunscreen'],['žuta bočica','yellow bottle'],['losion','lotion']]]],
alat:[['Alat','Tools'],[[8,1,['Čekić','Hammer'],['drvena drška','wooden handle'],['alat','tool']],[8,1,['Šrafciger, crveni','Screwdriver, red'],['ravni','flat'],['odvijač','tool']],[8,1,['Klešta','Pliers'],['zelene drške','green handles'],['alat','tool']],[8,1,['Metar','Tape measure'],['žuti','yellow'],['merenje','ruler']]]],
red3:[['Red knjiga','Row of books'],[[10,1,['Oliver Tvist – Čarls Dikens','Oliver Twist – Charles Dickens'],0,['roman','novel']],[10,1,['Veliki Getsbi – F. Skot Ficdžerald','The Great Gatsby – F. Scott Fitzgerald'],0,['roman','novel']],[10,1,['Mobi Dik – Herman Melvil','Moby-Dick – Herman Melville'],0,['roman kit','novel whale']],[10,1,['Frankenštajn – Meri Šeli','Frankenstein – Mary Shelley'],0,['roman','novel']],[10,1,['Tom Sojer – Mark Tven','Tom Sawyer – Mark Twain'],0,['roman','novel']]]]};
