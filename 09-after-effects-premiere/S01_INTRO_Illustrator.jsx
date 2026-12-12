#target illustrator
(function () {
    var root = Folder.selectDialog("Selecciona la carpeta COTE_S01_INTRO_PACKAGE");
    if (!root) return;
    var logoFile = new File(root.fsName + "/Assets/01_Identidad/Logo_Classroom_of_the_Elite.webp");
    var crestFile = new File(root.fsName + "/Assets/01_Identidad/Escudo_Escuela.webp");
    var stillFile = new File(root.fsName + "/Assets/03_Anime_Stills/S01_Ayanokoji_Frame_T1E01_04m30.jpg");
    if (!logoFile.exists || !crestFile.exists || !stillFile.exists) {
        alert("Faltan recursos. Extrae el ZIP completo y vuelve a ejecutar.");
        return;
    }
    var doc = app.documents.add(DocumentColorSpace.RGB, 1920, 1080);
    doc.rulerUnits = RulerUnits.Pixels;
    var H = 1080;
    function color(h) {
        var c = new RGBColor();
        c.red = parseInt(h.substr(1,2),16);
        c.green = parseInt(h.substr(3,2),16);
        c.blue = parseInt(h.substr(5,2),16);
        return c;
    }
    function makeLayer(n) { var l = doc.layers.add(); l.name = n; return l; }
    function rect(l,x,y,w,h,fill,stroke,sw,n,opacity) {
        var p = l.pathItems.rectangle(H-y,x,w,h);
        p.name=n; p.filled=!!fill;
        if(fill) p.fillColor=color(fill);
        p.stroked=!!stroke;
        if(stroke){p.strokeColor=color(stroke);p.strokeWidth=sw||1;}
        if(opacity!==undefined) p.opacity=opacity;
        return p;
    }
    function rounded(l,x,y,w,h,r,fill,stroke,sw,n) {
        var p=l.pathItems.roundedRectangle(H-y,x,w,h,r,r);
        p.name=n; p.filled=!!fill;
        if(fill)p.fillColor=color(fill);
        p.stroked=!!stroke;
        if(stroke){p.strokeColor=color(stroke);p.strokeWidth=sw||1;}
        return p;
    }
    function line(l,x1,y1,x2,y2,c,w,n) {
        var p=l.pathItems.add();
        p.setEntirePath([[x1,H-y1],[x2,H-y2]]);
        p.name=n;p.filled=false;p.stroked=true;p.strokeColor=color(c);p.strokeWidth=w;
        return p;
    }
    function text(l,s,x,y,size,c,font,n,tracking) {
        var t=l.textFrames.add();t.contents=s;t.position=[x,H-y];t.name=n;
        var a=t.textRange.characterAttributes;a.size=size;a.fillColor=color(c);
        try{a.textFont=app.textFonts.getByName(font||"Arial-BoldMT");}
        catch(e){try{a.textFont=app.textFonts.getByName("ArialMT");}catch(e2){}}
        try{a.tracking=tracking||0;}catch(e3){}
        return t;
    }
    function place(l,f,x,y,w,h,n) {
        var p=l.placedItems.add();p.file=f;p.width=w;p.height=h;p.position=[x,H-y];p.name=n;
        try{p.embed();}catch(e){}
        return p;
    }
    var bg=makeLayer("01_BG_BASE");
    rect(bg,0,0,1920,1080,"#090D17",null,0,"BG_NAVY");
    var still=makeLayer("02_VIDEO_STILL");
    place(still,stillFile,1060,0,860,1080,"AYANOKOJI_STILL_T1E01");
    var frame=makeLayer("03_FRAME_ACCENTS");
    rect(frame,22,22,17,1036,"#DA1964",null,0,"PINK_LEFT_STRIPE");
    rect(frame,22,22,1876,1036,null,"#374153",2,"OUTER_FRAME");
    line(frame,96,250,1005,250,"#2F3A4D",2,"TOP_RULE");
    line(frame,96,955,1820,955,"#2F3A4D",2,"BOTTOM_RULE");
    var emblem=makeLayer("04_EMBLEMA");
    rounded(emblem,1738,58,138,146,18,"#F5F5F2","#D6B56D",2,"EMBLEM_TILE");
    place(emblem,crestFile,1751,70,112,120,"SCHOOL_CREST");
    var logo=makeLayer("05_LOGO");
    place(logo,logoFile,100,72,620,105,"COTE_LOGO");
    var titles=makeLayer("06_TITULOS");
    rounded(titles,102,285,388,45,8,"#9E1748",null,0,"TAG_PILL");
    text(titles,"EXPEDIENTE 001 / PRESENTACIÓN",122,315,18,"#F6F5F2","Arial-BoldMT","TAG_TEXT",20);
    text(titles,"TOKYO METROPOLITAN",1030,86,18,"#EBEBEB","ArialMT","SCHOOL_NAME_1",25);
    text(titles,"ADVANCED NURTURING HIGH SCHOOL",1030,111,18,"#CDD3DD","ArialMT","SCHOOL_NAME_2",15);
    text(titles,"UNA ESCUELA.",100,465,76,"#F6F5F2","Arial-BoldMT","TITLE_1",0);
    text(titles,"CUATRO CLASES.",100,565,76,"#F6F5F2","Arial-BoldMT","TITLE_2",0);
    text(titles,"UNA COMPETENCIA.",100,665,76,"#DA1964","Arial-BoldMT","TITLE_3",0);
    text(titles,"Un sistema donde cada decisión puede cambiar",105,730,28,"#B0B9C6","ArialMT","SUBTITLE_1",0);
    text(titles,"tu posición.",105,770,28,"#B0B9C6","ArialMT","SUBTITLE_2",0);
    var graphics=makeLayer("07_GRAFICOS");
    var letters=["A","B","C","D"];
    for(var i=0;i<4;i++){
        var x=105+i*196;
        rounded(graphics,x,825,178,90,12,"#141C2B","#475469",2,"CLASS_"+letters[i]);
        text(graphics,"CLASE "+letters[i],x+20,855,16,"#D6B56D","Arial-BoldMT","CLASS_LABEL_"+letters[i],0);
        text(graphics,letters[i],x+20,900,44,letters[i]==="D"?"#DA1964":"#F6F5F2","Arial-BoldMT","CLASS_LETTER_"+letters[i],0);
    }
    rounded(graphics,1110,870,665,64,10,"#090D17","#D6B56D",1,"CHARACTER_TAG");
    text(graphics,"KIYOTAKA AYANOKOJI",1135,898,25,"#F6F5F2","Arial-BoldMT","CHARACTER_NAME",10);
    text(graphics,"OBSERVAR / ANALIZAR / ANTICIPAR",1137,922,16,"#D6B56D","ArialMT","CHARACTER_MOTTO",20);
    text(graphics,"CLASSROOM OF THE ELITE • INFOGRAFÍA AUDIOVISUAL",105,985,16,"#B0B9C6","ArialMT","FOOTER_LEFT",15);
    text(graphics,"S01 / 00:00–00:07",1620,985,16,"#D6B56D","ArialMT","FOOTER_RIGHT",10);
    var out=new Folder(root.fsName+"/Illustrator");
    if(!out.exists)out.create();
    var saveFile=new File(out.fsName+"/S01_INTRO.ai");
    var options=new IllustratorSaveOptions();
    options.pdfCompatible=true;
    options.embedICCProfile=true;
    doc.saveAs(saveFile,options);
    alert("S01_INTRO.ai creado con los recursos colocados automáticamente y capas separadas. No necesitas arrastrar imágenes manualmente.");
})();