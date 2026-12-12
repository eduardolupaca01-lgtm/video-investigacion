#target illustrator
(function () {
    if (app.documents.length === 0) {
        alert("Abre primero tu documento S01_INTRO de 1920 x 1080 px.");
        return;
    }
    var d = app.activeDocument;
    var ab = d.artboards[d.artboards.getActiveArtboardIndex()].artboardRect;
    var W = ab[2] - ab[0], H = ab[1] - ab[3];
    var sx = W / 1920, sy = H / 1080;
    if (Math.abs(W / H - 16 / 9) > 0.02) {
        alert("El documento debe ser 16:9 (1920 x 1080 px).");
        return;
    }
    function findLayer(n) {
        for (var i = 0; i < d.layers.length; i++) if (d.layers[i].name === n) return d.layers[i];
        return null;
    }
    if (findLayer("06_GRAFICOS")) {
        alert("La base ya existe. No ejecuto otra vez para evitar duplicados.");
        return;
    }
    function getLayer(n) {
        var l = findLayer(n);
        if (!l) { l = d.layers.add(); l.name = n; }
        l.visible = true; l.locked = false;
        return l;
    }
    function C(h) {
        var c = new RGBColor();
        c.red = parseInt(h.substr(1,2),16);
        c.green = parseInt(h.substr(3,2),16);
        c.blue = parseInt(h.substr(5,2),16);
        return c;
    }
    function R(l,x,y,w,h,fill,stroke,sw,n) {
        var p = l.pathItems.rectangle(ab[1]-y*sy,ab[0]+x*sx,w*sx,h*sy);
        p.name=n; p.filled=!!fill; if(fill)p.fillColor=C(fill);
        p.stroked=!!stroke; if(stroke){p.strokeColor=C(stroke);p.strokeWidth=(sw||1)*sx;}
        return p;
    }
    function RR(l,x,y,w,h,rad,fill,stroke,sw,n) {
        var r=rad*sx;
        var p=l.pathItems.roundedRectangle(ab[1]-y*sy,ab[0]+x*sx,w*sx,h*sy,r,r);
        p.name=n; p.filled=!!fill; if(fill)p.fillColor=C(fill);
        p.stroked=!!stroke; if(stroke){p.strokeColor=C(stroke);p.strokeWidth=(sw||1)*sx;}
        return p;
    }
    function L(l,x1,y1,x2,y2,color,width,n) {
        var p=l.pathItems.add();
        p.setEntirePath([[ab[0]+x1*sx,ab[1]-y1*sy],[ab[0]+x2*sx,ab[1]-y2*sy]]);
        p.name=n;p.filled=false;p.stroked=true;p.strokeColor=C(color);p.strokeWidth=width*sx;
        return p;
    }
    function T(l,s,x,y,size,color,font,n) {
        var t=l.textFrames.add();t.contents=s;t.position=[ab[0]+x*sx,ab[1]-y*sy];t.name=n;
        var a=t.textRange.characterAttributes;a.size=size*sy;a.fillColor=C(color);
        try{a.textFont=app.textFonts.getByName(font||"Arial-BoldMT");}catch(e){try{a.textFont=app.textFonts.getByName("ArialMT");}catch(e2){}}
        try{a.leading=size*sy*1.15;}catch(e3){}
        try{t.textRange.paragraphAttributes.justification=Justification.LEFT;}catch(e4){}
        return t;
    }

    // Reuse the empty default layer as the background layer.
    var bg=findLayer("01_FONDO");
    if(!bg && d.layers.length===1 && d.layers[0].pageItems.length===0){bg=d.layers[0];bg.name="01_FONDO";}
    if(!bg) bg=getLayer("01_FONDO");
    var emblem=getLayer("02_EMBLEMA");
    var character=getLayer("03_PERSONAJE");
    var logo=getLayer("04_LOGO");
    var titles=getLayer("05_TEXTO");
    var gfx=getLayer("06_GRAFICOS");

    var NAVY="#0A0E18", PANEL="#151C2B", PINK="#D51B63", RED="#9E1748";
    var WHITE="#F4F2EF", MUTED="#AAB3C2", GOLD="#D6B56D", GRID="#263044";

    // Background and frame.
    R(bg,0,0,1920,1080,NAVY,null,0,"BG_BASE");
    R(bg,0,0,18,1080,PINK,null,0,"BG_ACCENT");
    R(bg,78,70,1760,940,null,"#30394B",1,"BG_FRAME");
    L(bg,100,180,1820,180,GRID,1,"BG_TOP_RULE");
    L(bg,100,930,1820,930,GRID,1,"BG_BOTTOM_RULE");
    L(bg,1010,210,1010,900,GRID,1,"BG_DIVIDER");

    // Placeholder for school crest.
    RR(emblem,125,225,230,245,12,PANEL,GOLD,2,"TEMP_EMBLEM_FRAME");
    T(emblem,"COLOCA AQUI",157,330,22,GOLD,"Arial-BoldMT","TEMP_EMBLEM_LABEL");
    T(emblem,"EL ESCUDO PNG",154,365,18,WHITE,"Arial-BoldMT","TEMP_EMBLEM_LABEL_2");
    T(emblem,"Reemplaza este recuadro",145,420,13,MUTED,"ArialMT","TEMP_EMBLEM_NOTE");

    // Placeholder for Ayanokoji.
    RR(character,1120,205,610,680,18,PANEL,"#46536A",2,"TEMP_CHARACTER_FRAME");
    L(character,1160,250,1690,250,"#46536A",1,"TEMP_CHARACTER_RULE");
    T(character,"PERSONAJE PRINCIPAL",1170,300,20,GOLD,"Arial-BoldMT","TEMP_CHARACTER_HEADER");
    T(character,"AYANOKOJI",1170,365,46,WHITE,"Arial-BoldMT","TEMP_CHARACTER_NAME");
    T(character,"COLOCA AQUI EL PNG",1170,770,23,MUTED,"Arial-BoldMT","TEMP_CHARACTER_LABEL");
    T(character,"Pose de cuerpo completo o medio cuerpo",1170,815,15,MUTED,"ArialMT","TEMP_CHARACTER_NOTE");

    // Placeholder for title logo.
    RR(logo,125,85,700,145,10,PANEL,PINK,2,"TEMP_LOGO_FRAME");
    T(logo,"COLOCA AQUI EL LOGO",165,160,29,WHITE,"Arial-BoldMT","TEMP_LOGO_LABEL");
    T(logo,"CLASSROOM OF THE ELITE",165,195,16,MUTED,"ArialMT","TEMP_LOGO_NOTE");

    // Main title.
    T(titles,"UNA ESCUELA.",135,555,76,WHITE,"Arial-BoldMT","TXT_LINE_1");
    T(titles,"CUATRO CLASES.",135,655,76,WHITE,"Arial-BoldMT","TXT_LINE_2");
    T(titles,"UNA COMPETENCIA.",135,755,76,PINK,"Arial-BoldMT","TXT_LINE_3");
    T(titles,"UNA HISTORIA DE INTELIGENCIA, PODER Y ESTRATEGIA.",140,835,21,MUTED,"ArialMT","TXT_SUBTITLE");

    // Motion-graphics labels.
    RR(gfx,135,260,390,42,8,RED,null,0,"TAG_TOP");
    T(gfx,"ARCHIVO ESCOLAR / INTRODUCCION",155,289,16,WHITE,"Arial-BoldMT","TAG_TOP_TEXT");
    T(gfx,"S01 / 00:00—00:07",1510,125,17,GOLD,"Arial-BoldMT","TAG_TIME");
    L(gfx,135,875,900,875,PINK,3,"ACCENT_BOTTOM");
    T(gfx,"INFOGRAFIA AUDIOVISUAL",135,975,15,MUTED,"Arial-BoldMT","FOOTER_LEFT");
    T(gfx,"CLASSROOM OF THE ELITE",1480,975,15,MUTED,"ArialMT","FOOTER_RIGHT");

    bg.locked=true;
    alert("Base S01_INTRO creada. Coloca los PNG del escudo, Ayanokoji y logo en sus capas. Oculta los objetos TEMP_ al reemplazarlos.");
})();