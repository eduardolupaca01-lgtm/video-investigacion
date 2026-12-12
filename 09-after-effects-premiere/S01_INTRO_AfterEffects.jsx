#target aftereffects
(function () {
    app.beginUndoGroup("S01_INTRO - Classroom of the Elite");
    if (!app.project) app.newProject();

    var f=File.openDialog("Selecciona S01_INTRO.ai","*.ai");
    if(!f){app.endUndoGroup();return;}

    var io=new ImportOptions(f);
    try{io.importAs=ImportAsType.COMP_CROPPED_LAYERS;}
    catch(e){io.importAs=ImportAsType.COMP;}

    var item=app.project.importFile(io);
    var comp;
    if(item instanceof CompItem) comp=item;
    else {comp=app.project.items.addComp("S01_INTRO_AI",1920,1080,1,7,24);comp.layers.add(item);}

    if(comp.width!==1920 || comp.height!==1080){
        var wrap=app.project.items.addComp("S01_INTRO_1920x1080",1920,1080,1,7,24);
        wrap.layers.add(comp);comp=wrap;
    }
    comp.name="S01_INTRO_7S";comp.frameRate=24;comp.duration=7;
    comp.workAreaStart=0;comp.workAreaDuration=7;comp.motionBlur=true;

    function find(comp,n){
        for(var i=1;i<=comp.numLayers;i++) if(comp.layer(i).name===n)return comp.layer(i);
        return null;
    }
    function prop(layer,n){return layer.property("ADBE Transform Group").property(n);}
    function reveal(layer,t0,t1,dx,dy,scale0){
        if(!layer)return;
        var p=prop(layer,"ADBE Position"),s=prop(layer,"ADBE Scale"),o=prop(layer,"ADBE Opacity");
        var endP=p.value, startP=[endP[0]+dx,endP[1]+dy];
        p.setValueAtTime(t0,startP);p.setValueAtTime(t1,endP);
        var endS=s.value,startS=[scale0,scale0];
        if(endS.length>2)startS.push(endS[2]);
        s.setValueAtTime(t0,startS);s.setValueAtTime(t1,endS);
        o.setValueAtTime(t0,0);o.setValueAtTime(t1,100);
        layer.motionBlur=true;
    }
    function fade(layer,t0,t1){
        if(!layer)return;
        var o=prop(layer,"ADBE Opacity");o.setValueAtTime(t0,0);o.setValueAtTime(t1,100);
        layer.motionBlur=true;
    }

    var bg=find(comp,"01_FONDO");
    var emblem=find(comp,"02_EMBLEMA");
    var character=find(comp,"03_PERSONAJE");
    var logo=find(comp,"04_LOGO");
    var titles=find(comp,"05_TEXTO");
    var gfx=find(comp,"06_GRAFICOS");

    if(bg){
        var s=prop(bg,"ADBE Scale"),v=s.value,w=[v[0]+2,v[1]+2];
        if(v.length>2)w.push(v[2]);
        s.setValueAtTime(0,v);s.setValueAtTime(7,w);
    }
    reveal(emblem,0.20,1.00,-35,20,82);
    reveal(logo,0.35,1.20,-45,0,90);
    reveal(character,0.65,1.65,140,15,94);
    reveal(titles,1.30,2.10,-55,30,98);
    fade(gfx,1.65,2.30);

    for(var j=1;j<=comp.numLayers;j++){
        var lyr=comp.layer(j);lyr.startTime=0;lyr.inPoint=0;lyr.outPoint=7;
    }

    var master=app.project.items.addComp("COTE_MASTER_110S",1920,1080,1,110,24);
    master.motionBlur=true;
    var intro=master.layers.add(comp);
    intro.name="S01_INTRO_00-07";intro.startTime=0;intro.inPoint=0;intro.outPoint=7;
    master.openInViewer();

    var save=File.saveDialog("Guardar proyecto After Effects","*.aep");
    if(save){if(!/\.aep$/i.test(save.name))save=new File(save.fsName+".aep");app.project.save(save);}
    app.endUndoGroup();
    alert("Secuencia creada: S01_INTRO_7S (1920x1080, 24 fps, 7 s) y COTE_MASTER_110S (110 s). Revisa que hayas reemplazado los marcadores TEMP_ por tus PNG.");
})();