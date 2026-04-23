function Visibleaside(){
    
    document.getElementById('aside').style.display = "block";
    document.getElementById('nav_header').style.background = " linear-gradient(to bottom, rgba(0,0,0,0.8), rgba(0,0,0,0.2))";
    
}
function inVisibleaside(){
    document.getElementById('aside').style.display = "none";

}

function VisibleIconeJouer(media_card, icone_jouer){
    var card = document.getElementById(media_card);
    var icone = document.getElementById(icone_jouer);
    console.log('media card ok ' + media_card);
    console.log('icone ok '+ icone_jouer);

    
     if (icone.classList.contains('icone_jouer_invisible')) {
        console.log('test icone');
        icone.classList.add('icone_jouer_visible');
        icone.classList.remove('icone_jouer_invisible');
        return true;
    }
    else {
        console.log('test icone 2');
        icone.classList.add('icone_jouer_invisible');
        icone.classList.remove('icone_jouer_visible');
        return false;
    }
}

function visibleTooltip(){
    var visible =  document.getElementById('tooltip');
   
        visible.style.display = 'block'
    
}
function invisibleTooltip() {
    var invisible =  document.getElementById('tooltip');
   
        invisible.style.display = 'none'
}
function visiblePodcast() {
    var podcast = document.getElementById('podcasts_menu');
    var section = document.getElementById('section_menu');
    var brows = document.getElementById('browse_all');

    podcast.style.display = 'block';
    section.style.display = 'none';
    brows.style.display = 'none';
}

function visibleSection() {
    var podcast = document.getElementById('podcasts_menu');
    var section = document.getElementById('section_menu');
    var brows = document.getElementById('browse_all');

    podcast.style.display = 'none';
    section.style.display = 'block';
    brows.style.display = 'none';
}

function visibileBrowse() {
     var podcast = document.getElementById('podcasts_menu');
    var section = document.getElementById('section_menu');
    var brows = document.getElementById('browse_all');

    podcast.style.display = 'none';
    section.style.display = 'none';
    brows.style.display = 'block';

}

function linkButtonLogin() {
    
    window.location.href = "login.html";
    
}

function linkButtonSign() {
    
    window.location.href = "signup.html";
    
}