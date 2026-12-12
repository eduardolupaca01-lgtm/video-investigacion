#target aftereffects
(function () {
    app.beginUndoGroup("COTE — S01 Intro animada");
    var root=Folder.selectDialog("Selecciona la carpeta COTE_S01_INTRO_PACKAGE");
    if(!root){app.endUndoGroup();return;}
    var aiFile=new File(root.fsName+"/Illustrator/S01_INTRO.ai");
    var clipFile=new File(root.fsName+"/Video/S01_AYANOKOJI_Clip_T1E01_04m27-04m34.mp4");
    if(!aiFile.exists || !clipFile.exists){
        alert("Falta S01_INTRO.ai o el clip de Ayanokoji. Ejecuta primero el script de Illustrator.");
        app.endUndoGroup();return;
    }
    if(!app.project)app.newProject();
    var io=new ImportOptions(aiFile);
    io.importAs=ImportAsType.COMP_CROPPED_LAYERS;
    var aiComp=app.project.importFile(io);
    if(!(aiComp instanceof CompItem)){
        alert("No se pudo importar el AI como composición con capas. Guarda el AI con PDF compatible.");
        app.endUndoGroup();return;
    }
    aiComp.name="S01_AI_LAYERS";
    aiComp.duration=7;
    aiComp.frameRate=24;
    function findLayer(comp,n){
        for(var i=1;i<=comp.numLayers;i++) if(comp.layer(i).name===n) return comp.layer(i);
        return null;
    }
    function prop(layer,n){return layer.property("ADBE Transform Group").property(n);}
    function reveal(layer,t0,t1,dx,dy,s0){
        if(!layer)return;
        var p=prop(layer,"ADBE Position"),s=prop(layer,"ADBE Scale"),o=prop(layer,"ADBE Opacity");
        var ep=p.value,es=s.value;
        p.setValueAtTime(t0,[ep[0]+dx,ep[1]+dy]);
        p.setValueAtTime(t1,ep);
        var ss=[s0,s0];if(es.length>2)ss.push(es[2]);
        s.setValueAtTime(t0,ss);s.setValueAtTime(t1,es);
        o.setValueAtTime(t0,0);o.setValueAtTime(t1,100);
        layer.motionBlur=true;
    }
    for(var i=1;i<=aiComp.numLayers;i++){
        var lyr=aiComp.layer(i);lyr.startTime=0;lyr.inPoint=0;lyr.outPoint=7;
    }
    var base=findLayer(aiComp,"01_BG_BASE"); if(base) base.enabled=false;
    var still=findLayer(aiComp,"02_VIDEO_STILL"); if(still) still.enabled=false;
    reveal(findLayer(aiComp,"04_EMBLEMA"),0.15,0.85,0,-30,82);
    reveal(findLayer(aiComp,"05_LOGO"),0.25,1.10,-50,0,92);
    reveal(findLayer(aiComp,"06_TITULOS"),1.20,2.05,-35,25,98);
    reveal(findLayer(aiComp,"07_GRAFICOS"),1.65,2.35,0,20,96);
    var scene=app.project.items.addComp("S01_INTRO_7S",1920,1080,1,7,24);
    scene.motionBlur=true;
    var bg=scene.layers.addSolid([9/255,13/255,23/255],"BG_NAVY",1920,1080,1,7);
    bg.name="00_BG_NAVY";
    var clip=app.project.importFile(new ImportOptions(clipFile));
    var video=scene.layers.add(clip);
    video.name="AYANOKOJI_ANIME_CLIP_T1E01";
    video.startTime=0;video.inPoint=0;video.outPoint=7;
    prop(video,"ADBE Position").setValue([1490,540]);
    prop(video,"ADBE Scale").setValue([100,100]);
    var op=prop(video,"ADBE Opacity");
    op.setValueAtTime(0,0);op.setValueAtTime(0.45,100);
    var sc=prop(video,"ADBE Scale");
    sc.setValueAtTime(0.45,[100,100]);sc.setValueAtTime(7,[104,104]);
    video.motionBlur=true;
    var design=scene.layers.add(aiComp);
    design.name="ILLUSTRATOR_GRAPHICS_AND_LOGO";
    design.startTime=0;design.inPoint=0;design.outPoint=7;
    var master=app.project.items.addComp("COTE_MASTER_110S",1920,1080,1,110,24);
    var intro=master.layers.add(scene);
    intro.name="S01_INTRO_00-07";
    intro.startTime=0;intro.inPoint=0;intro.outPoint=7;
    scene.openInViewer();master.openInViewer();
    var saveFile=new File(root.fsName+"/AfterEffects/COTE_MASTER_110S.aep");
    app.project.save(saveFile);
    app.endUndoGroup();
    alert("Creado: S01_INTRO_7S y COTE_MASTER_110S. La intro usa el clip real de Ayanokoji y los gráficos del AI por encima.");
})();