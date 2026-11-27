// Final-screen portraits from the Figma frames, by score range (see finish() in game.js).
const PORTRAITS = {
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
