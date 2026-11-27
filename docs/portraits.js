// Portraits from the Figma frames: the start screen, and the final screen by score range (see finish() in game.js).
const PORTRAITS = {
    start: `                       ...   .   .     .........                ...                       
                      .                     .............          ..                     
                           ...   ............           ...                               
                 .       ..   ....     ...'.......        ..                              
               ..      .    ........',,,'...                                              
                        .................'.........,'.''.......                           
                  .     ..........'','.',',,';::cllcccllccc;,,...                         
       .....          ......  .........',;,;coxxxxxdddooooolc:;''.                        
      .'..          . . .......'''.';::cllodO0OkOOOOkxxxdxooocc:'..                       
      .....        .......';;;,,:coddooxkO0XK00000O00OOkkxxddlcc;..                       
      .,'        .......,,'.,coooxxxkO00KKKKklkKKO000OOkkkkxdlll;...            ..        
       ..          ....,::cloooddxkOOOOO0O00OOKK000000OOOOkkxooc'.''.            .        
       '          .,,:clododxdkkkOO0K000KKX000000O00OOO0OOkxxxoc:c;,.                     
       .         .;;:cldxxxxkkkO0O00OOO000KO000KK0K0OOOOOkkkOkdolc;'                      
                .,;,:ldkOOkOOxOO0XX0OKXK0KK0KXXXXXXKK0000OkOOkxddc'.                      
                ','....,cdO0OkKKKXNKNX0kXKKKXNNXXXXXXXKK0O0OOOkxlcc.            .         
      .         ,''.';;. ....;loxOKXX0kOWXK0NWNNWNNWWWWNK00OOkkxxdc:,.         ..         
      .        ';::cdxoddc,',,;:;oO0K0000KOdoxl:lool::cloodxxkkxkkkd:,   . ...'..         
               :clc...kd. .'dc;',,,o0KWNKkxdoccc:,;,cdxdodddkkOOOOkkl'... ..';'..         
              .:oo;..cKd  ..0Xcl:,.:OXNX0xkxdol:,cxl;;lxOXNNXKXXKK0Ox:.     .'..          
              ;lxo,;codooldkxlld:..dOXXXOdxOKOdd0WO. ..l0,:kWWNNXK00kl       ...          
        .     loxdclodxkxxxxxxl;..l0NNWN0xodO0d:ck0;..,00d,,:0NXNXK0Od.      ....   .     
        l.   'ooddxdxxOOOOOxdol:;;x0KXNXXKkkkxkxddxkOOkO0XxdloO0KKKK0k.       ...    .    
       .l. . ;loxxkkkOOkkkxkOxl,.lO0XKKKKXKOXK00000O0O00KK0Oxx00KKKKKo.       ..     .    
       ':. . :loxxkO000OOOk00d,,dKXKKK0OKKKKXXXXKKKK00K00OkOOO0KKXKXNO;   .   ..  .  ..   
        ..   :llkxx0K0000K0Kk';xKNWNWWNNKO0XNNNNKXXXKKK00000KKKKXXXNN0;       ..  .....   
             ;lcdxOO000KKKX0;c:dXWWMWWWMWXOkNWWNNXXXXXKXX0XNXNXO0NNNNX;....,, .   .'''.   
         .'  .cclokOO000KX0d;xc.oKKXNNkooKW0KNNNNNNXNNNNKNNWNNWWWWWNNXoxcc:,. . . .''     
           . .:lccdkkO0XK0Oko;:.,loO0kkddo00XNXXXNNNNWWNNWNWWMMWWWWWWXo,,,;:.  ...'.      
            ..;lccokxOOooxdlc...,xXlld,old0KXXXKNXNNNNNWNWMMMWWWWWWNX0oox0k:..',,.        
              .cc:lxko;lc;;;...';dO.,d:;oxdO0KKKXXNNNNNNWWWMMWMMWWNW0kKNMXo..,'.          
               colcdx.,:;::l:clKXOkdOocc;ldoodokOKNWWNNWWWMMMWMMWWWOxXOKWd  ..            
               ,lllcc.,lcoccc::coOO0kOO000xoxooxkdkNWWWMWMWWWWMMMMO lXX0:  .              
                :lc.cc,;ll;...',,;;c:lccclodddxd0xoNWMMMWWNNWWMMMO         .              
                .,,.;c.;loddddooxxxxOkkkkkkxdc.,cxd0NWNWWNNNWNWMd         .               
                 .'....;lodddxo:;oddkOKNNNXX0Odc.o00X00WWNNXKXN:       ...                
                  .,....',:dxxd;,,;cdkO0XXKKKKOc:;KKNNKXNNNXN0'        ..                 
                   .......ckxdoookx0OKKOXXOkdocc,;oOOXXXN0NXK,    .....                   
                  ;    . .;,,lllkOk0OKXkOOxOdc:.,:oldkKKK0dkK.  .';;'                     
                  l:     .'.':xx0kxoxl0llx;::od;;oxkx00N0:xWx    ;;,.                     
                 .:l;   ....'.;cxo:lkdd:,;,,o;;;,l;:dklcdXMW.     .;.                     
                 .;ccc.    ..,;;cclcldc'.;.c;:c..c,.'cdKXNWx       ..                     
                  'cll::'.     ....'.., ...;'.''.,,ckKKNNNN;        .                     
                  .;cllol:;..              ....;oxOKKXXKXXOc'                             
                  .,:llooolc:;'.      .....;lkkkkOKKKXXKK0dlc.                            
                   ':clloddddoll;,...;:ldxkxxkxkO0KKXXKKK0xdd                             
                    ,cclldxkkxxxolc:;,loxxxdkxO0KKKKXKK00Okk;                             `,
    boss: `                                                                                          
                                                                                          
                                                                                          
                                     ..         ..;;;'..                                  
                                  ..,:'... ....    ..'.....                               
                               .'...         ...'..   ......                              
                            .',',.....    .  .cl'. ,,.   .....                            
                          ..,''..';;.    :.. .cc.   .:.  .;. ....                         
                        ......'';l,;.  .,:;.....''..'.,;  ;,  ..                          
                       ;.... ....'c:...;:;c;,';,'',:;; :.  ;.                             
                      ..'.'....  .;,':cdoooooolc:c:'.. ';  .'......                       
                    .....''...   ...:ldodxdddoddoc:'.. ,l; .,...;:,,,,..                  
                 .. ....,..... .  'cldddxxxxxxxxxkxoc. :.. ..      .:,..                  
              .'....'........  ...odooodxxxxxdxxxxxkxd.    .. ..  .'...                   
             .'.:c,........    ..  .xxdxxddxxxddxxxxkk,   .c,     .;:.    ..              
             ,:c:'................. dkxxxxxdddxdxxxxxxd.  .,'      ....   ..              
             ,cll;..........  ....;.lkxxxdddddxddxdddol;   .'       ..    ...             
             :lcc:'.  ...........'. '';cloddddo:c,',;:col;..        .    . ....           
             .,:,'...............c;;cc:;;:c:::;,,;;;:clllc;.       ..       ...           
              .. ......                   .xdoc.            ..     .         ..           
              .', ',....   '.             ;NKOd,          d ...        .......            
                ..  ......               ,lK0xoc,          ;.. .                          
                   .      ..'          'cxxkxdllxc'    ,' ,, '''.  .                      
                          ';loddxxxxxxddodkOOxocldkxxxdddoc::;,..           ..            
                          'cldxxkkkkxkol;coooc''::dxxxxxddolc;,..            '            
                  ....    .lcodddddddd:.  .,'   ..lxddooollc:;'...                        
                    .. ....c:clloooooolc::''.;ccloxddoollcc:;'....,;.   .                 
                     .  .,.::::llllllddxxxxkOkxxxddollllcc;;;'...;cc.  .                  
                         .,;ccccll:,.......''.....''':c:::;:;,..  .                       
                            oclcloolc;;:;coddlc;,;,;:lc::;::;''                           
                       .... .occcclllccccccccc:ccccccc:;;;;;,..                           
                       .;c.. .occcccccccclllllclccccc::;;;,'..    .'  ..                  
                        .;;.   :ccccclloooddddooolllc:;,,''...        ,.                  
                          ..   .,:::clllllllllollllc;,'.'.....                            
                        .;,.   ,,'';;::ccccccccc::;,''........  .  ....                   
                            '  ,:,'..',;;;;:;;;;,,''........''  .;;:,'                    
                               :c:,'...'''',,,,,'.........,;;'   ...                      
                               .cc:;,...................';:::'                            
                              .:clcc:,,'..............';:ccc:,'.                          
                              xcccllc:;;,,',,,,''''''',:ccccc:.dd                         
                             cOlccllllc:;;;:;::;,,;,,;cccllcc:, X;                        
                            ;kkO:cllollcc:c:cc:::;;;:clllllcc:,.Ko:                       
                        .':cxxkOOcllllllccclcccccc::cllollllc:;OOllodc,.                  
               ..,:codxkkkxdxxxkkklloollllcccccccccclooolllcc:x0olllokxkkxo:,.            
          .'ckOkkxxxxkkkkkddxxkkkOxcloooollllllccllooooolllcco0xclooddkkkxxkkO0x,         `,
    happy: `                                                                                          
                                                                                          
                                                                                          
                                    .....,c'..:'.';;;'..                                  
                                   .,:'... ....    ..'.....                               
                               ..  .         ...'.    .......                             
                            .';,,.....    .  .ll,. ,,.   .....                            
                          ..'''..':;.    :.. .cc.    :.  .;. ...                          
                         ......';l,;.  .,:;.....''..'.,;  ;,  ..                          
                        .... .. .'c:...;:;c;,';,'',:;, :.  ;.                             
                      ..'.'....  .:,'cldoddddoll:c:'.. ';  .'.....                        
                     ....''...   ...:oxdxxddddddol:,.  ,l; .,...;:;,,,..                  
                 .  ...',..... .  .clxddxkxxxxxxxkxdc. :.. ..      .:,..                  
              ......'..'.....  ...dddddxxxxxxxxxkkkkkx.    .. ..  .'...                   
            .,'.:c,........    ..  .xkxxxxxxxxxxxxxkkk,   .c,     .;c.    ..              
           .';:c:'............ ...' dkxxxxxxxxxxxxxkkkd.  .,'      ....   ..              
           .,;cll;..........  ....;.lkxxxdddddxddxdddol;   .'       .     ...             
            ':llcc'.  .... ......'. '.':clooooo;:'.',;coc,          .    . ....           
             .,:,'...  .........,xcoxoc;;coddo:,,;clcoxxdxd.        .       ...           
              .. .. ... .. ......   ..',;;okkx:','..;   '... .'              ..           
              .', ',...    ...  ....cd;cl:okkd::llldkc,;c,,....        ........           
                 .  .....  ....,:lodddxdl:okko:cldxdddlcclc.....                          
                   .      ...,:lodxxxxdoccoxxo::codxkxdoll;,'....                         
                          ',:loddxxxxddlcokOOxlcclxxxxxdol:;;,'..           ..            
                          'cldxxxxxxdxlc,:odo:'';;oxdddddoolc;,..            '            
                   ...    .llodddddddx;.  .,'   ..cxddooooll:;...                         
                   ... ....c:cloooodddocc:''.;ccldxxdoooocc:;'.. .,;.   .                 
                     .  .,.;::cllollodxxxkxOOOkkxxdololllc:;;'...;ll.                     
                         .,;ccccloc,.......''.....''':ccc:::;,..  .                       
                            olllloolc;;;;:ldol;,',,;:lc:::::;'.                           
                        ..  .ollcclllclccccccccccccclc:::;:;,..                           
                       .;c.. .olccllclclllllollllccccc::;;,'..    .'  ..                  
                         ;;.   :ccclllooooddxxdoooolc:;,,'....        ,.                  
                          ..   .,::ccloooooooooooolc:,'.'.....                            
                        .:,.   ,,'';;:cclcccccccc:;,''........     ....                   
                            '  ,:,'..',;;;:::;;;;,,'........,'  .:;:,'                    
                               :c:,'...''',,,,,,'.........,;;'   ...                      
                               'cc:;,............. .....';:c:'                            
                              .clllc:;,'......... ....';:ccc:,,.                          
                              xccllllc;;,,,,,,,'''''',;:clllc:.dd                         
                             l0oclllllc:::;::::;,;;,,;cllllll:, X:                        
                            :kOOcllooolcccccccc:::;;:llloollc:;.Xoc                       
                        .,;ckkkOOcllooollclllccccccccloooollc:;OOloodc,..                 
               ..;:lodkkkkxxxxkkOkllooooollccccccccclooooolccck0dlllokkkOkoc,.            
          .'lxOOkkkkkkkkkkxxxkkkkOklooodoollllllllloodoooolcloKxlooddxkkkkkkk0Kx,         `,
    sad: `                                                                                          
                                                                                          
                                                                                          
                                   .'lllolc''.;..',;;,;:dl.                               
                                  .:;,.... ....    ..'....;'                              
                               ''...          ..'.    .......                             
                            .';,,.....    .  .cc'  ',.   .....                            
                           '''...,;;.    :.. .::     ,.  .;. ...                          
                          ......;:,,.  .,:;....',,.''.,,  ;,                              
                       ....... ..'c,...::;c;,','..';;, :.  ;                              
                      '.'.'...   .;'':ldooodoolc:c:'.. ';  .'.....                        
                     ...''' ..    ..:ododxdddodooc:,.  :c, ., ..;:,,,,..                  
                 .  ...',....  .  'codddxxdxxddxxxxoc. :.  ..      .:'.                   
              ......'........ ....doooodxddddddddxxkxd.    .. .   .'...                   
             ''.::,....  .    ...  'xxdxxdxxddoddxxxdd'   .:'     .,:.    ..              
           .';:::....'........ .....xxxxxdollodxxkxdxxo.  .'.      ....   ..              
           ',,ccl,....... .  .....',xxcoooddddo::;;odxOo.  ..       .      ..             
            ';lcc:'.  .... ........ .',::ooodol:;;'....;:'          .    . ....           
             .,:,'...  .........,;',''',',lodl'.....,coxxd:. ..     .       ...           
              ..  . ... .. .......   ...,'ckko,,'..'c.. ..,....              ..           
              .., ''...    ...  ....cdclo:lxxd:cldood:,';......        .......            
                    .....  ....,:clloddol:lxxl::loxddoolc::.....                          
                          ...,cloooddddl:coxdl:;cooddddolc;,''...                         
                          .,:loooodddddccoxOkoc:;ldddddolc:;,,'..           ..            
                          'cloddddddddo:''ccc,..;;dddddooolc:;,..            '            
                   ...    .ccloodddoddo..  ..  ...dddooolllc;,'..                         
                   ... ....c:clloooddddcclc;;olclodddooollc:;,.. .';.   .                 
                     .  .,.;::clloodooddxdxkkkdxxddoooollc;;;'...,cc.                     
                         .,;ccccloooooc,''.''....;cllllllc;:;,..  .                       
                            occcllol'.';;:oolol;,,.':lccc::;;''                           
                        ..  .occllllol::;,'.'.'',;::lc:::;;,,..                           
                       .;c.. .lccccc:;;,',:lol:;,,;;;;;,,,''..    .'  ..                  
                         ;;.   ::::::::cloooooloolc::;,'''....        ,.                  
                          ..   .,::::loool::ccc:cllc:;'.......                            
                        .;,.   ,,.',;:ccllccc::ccc;,''........     ....                   
                            .  ,:,...',;;;;;;;;;;,,'........''  .;;;,'                    
                               :c;,'...''''',,''..........,;;'   ...                      
                               .cc:;,............   ....,;:::'                            
                              .cclcc:;,''.............';:ccc:,'.                          
                              xccllllc;;,,,,,;;,.''''';:ccccc:.dl                         
                             l0lccllllc:;;;;;::,,,;,,;:clllcl:, X;                        
                            ;kk0cclloolccc:::::::;;;:clllllcc:,.Xo;                       
                        .,:cxkkOOcllolllccclcccccc:cclloolllc:;OOloodc'..                 
               ..';codxkkkxxxxkkOkllooolllcccccccccclooolllcc:x0olllokxkOkoc,.            
           .:kOkkkkkkkkkkkxxxkkkkOkclooooollllllcllloooolllccoKxlooodxkkkkkkk0Kx,         `,
    facepalm: `                                                                                          
                                                                                          
                                                 ....   .                                 
                                   .'.............','';clc'                               
                                 ..,,'...          ..'.....                               
                              ......         ..      ........                             
                            .',......     ..  .:;..'.     ....                            
                         ...''''...,.    '.  .,l;   .,.. .'. ...                          
                       ..........:;'.   .c..  .,.     .;. ';  .                           
                      .. ..... .,',;.  .,;;..    ...''. ;. ..                             
                      '.......   .;...,c::c;''.,::,,..  ...  .....                        
                      .......    ...';looollllccccc,..   ';. ...;,,'....                  
                .   .........     .';ldlodollollcc:;,.   '.. .     .';..                  
               .............. ..  ,:colloocdx,ooooll:,;. .   . .   .'...                  
               .,..'........  . .'lllllllldo:.cdodooodOOd    ;.    .''.    .              
                 ...... .     .  .clooolool:.;xddoodxxoo,   .,.     .,.    ..             
                 ............ ....;ooodxdl'.cddddddooo' ..   .'.     ..     ..            
                ''.....      ...'.,oodxxd,.loloxxxxo,  .;...              . .,.           
               .''..  ..........  .ddddd' ,:oxxxxxc. .';:k0k:        .                    
              .....  .....   .....loodo,  'xdddox;  .'lkkOxl;   .             .           
              .. .. ..      .....ldddd:  ,Oxxdll'   ;k0Okd,     .         ..              
                 .......'.      'dddol. ;kkxxo;  .lOOkxo,   ..               .            
                  .     '''. ...ddooo:.ckxdoc.  oOxxddc   .';...                          
                  .    .llc,.,,oddoodddddolc. :OOkxo:,  ..;cc;...            .            
                       oddl:.:clddddoloollc:dxxxdo:.   'okxl:,'..            .            
                   '.  dddoc.;clooolcllllodxdddoc.  'oxkkxl. ,'..       .                 
                   ..  ddddo:;;looc:ccloddddool;..:kOxxc;.  ''... ...                     
                       odxdoccclollcccooooolclc:dOkxdo,.  .','.. .,,.                     
                       ddxoclccllllllllll::cldddoddl,.  ..,,,'..                          
                       lddcccccllclollolcclllccolll.   .',,,,'..                          
                       .olcccccllllollollllllllc;;.   .'',,,'..   ..                      
                        cc::cclolllllllllloool:,,.  ..',,,''...    .  ,.                  
                        ,c:cccllllloollloooolclc. ...','''....        .                   
                         :ccclllllloollooooollc' ..',,,'......                            
                         .lclllllolllooooolllc'  .',,,........  ..                        
                          lllllooooooollllc:;. ..',,'........'                            
                         'loolooooooooolc:;,...''''........''..                           
                        ,llooooooddddolcc;...............'',,.                            
                      .coddddollooddocc:,'....    ......,,,;;'.,                          
                     .odxxkkkkkkxxdoc::,...............,;;;;;;..x.                        
                    .odxxxkkkkkkkkOOxd:. ......''.'''',;;:::;,. dd                        
                    oddxxxxkkkkkkkkkkO0d.......'''''',;::c::;;'.Odc                       
                ..'oddxxxxkkkkxxkkkkkxkOk.....'',,,;,;:ccc::;;'dOlcc,.                    
        ..,:lddooddddxxxkkkkkxxxxxxxxxdxK.....',,,,;;:cccc:;;;oOoccclxxdl;'               
    lxkkkxdddxxxxodxxkxkkkkkkxxxxxdooddx0,...',,;;;::cccc:::;lOxclooooxxxdxOx;            `,
};
