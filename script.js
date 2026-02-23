// Initialisation des particules
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('particles-js')) {
        particlesJS('particles-js', {
            particles: {
                number: { value: 80, density: { enable: true, value_area: 800 } },
                color: { value: '#ff3366' },
                shape: { type: 'circle' },
                opacity: { value: 0.5, random: false },
                size: { value: 3, random: true },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#ff3366',
                    opacity: 0.4,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: 'none',
                    random: false,
                    straight: false,
                    out_mode: 'out',
                    bounce: false
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: { enable: true, mode: 'repulse' },
                    onclick: { enable: true, mode: 'push' },
                    resize: true
                }
            },
            retina_detect: true
        });
    }
});

// Fonction pour générer le mot de passe
function genererMotDePasse() {
    const prenom = document.getElementById('prenom')?.value.trim();
    const nom = document.getElementById('nom')?.value.trim();
    const dateNaissance = document.getElementById('dateNaissance')?.value;
    const errorMessage = document.getElementById('errorMessage');
    
    // Vérifier si on est sur la page générateur
    if (!prenom || !nom || !dateNaissance) {
        if (errorMessage) {
            errorMessage.style.display = 'block';
            errorMessage.textContent = '❌ Veuillez remplir tous les champs';
            setTimeout(() => {
                errorMessage.style.display = 'none';
            }, 3000);
        }
        return;
    }
    
    if (errorMessage) errorMessage.style.display = 'none';
    
    // Extraire l'année de naissance
    const annee = new Date(dateNaissance).getFullYear();
    
    // Caractères pour renforcer le mot de passe
    const caracteresSpeciaux = ['!', '@', '#', '$', '%', '^', '&', '*', '-', '_', '+', '='];
    const chiffres = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
    
    // Nettoyer les entrées
    const prenomClean = prenom.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const nomClean = nom.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    
    // Générer différentes variantes
    const variantes = [
        `${prenomClean}${nomClean}${annee}`,
        `${prenomClean}.${nomClean}${annee}`,
        `${prenomClean}_${nomClean}${annee}`,
        `${prenomClean}${nomClean}@${annee}`,
        `${prenomClean.charAt(0)}${nomClean}${annee}`,
        `${prenomClean}${nomClean.charAt(0)}${annee}`
    ];
    
    // Choisir une variante aléatoire
    let motDePasseBase = variantes[Math.floor(Math.random() * variantes.length)];
    let motDePasse = motDePasseBase;
    
    // Ajouter des caractères aléatoires
    for (let i = 0; i < 3; i++) {
        const pos = Math.floor(Math.random() * motDePasse.length);
        const type = Math.random();
        if (type < 0.5) {
            motDePasse = motDePasse.slice(0, pos) + chiffres[Math.floor(Math.random() * chiffres.length)] + motDePasse.slice(pos);
        } else {
            motDePasse = motDePasse.slice(0, pos) + caracteresSpeciaux[Math.floor(Math.random() * caracteresSpeciaux.length)] + motDePasse.slice(pos);
        }
    }
    
    // Ajouter une majuscule aléatoire
    const indexMaj = Math.floor(Math.random() * motDePasse.length);
    motDePasse = motDePasse.substring(0, indexMaj) + 
                 motDePasse[indexMaj].toUpperCase() + 
                 motDePasse.substring(indexMaj + 1);
    
    // Afficher le mot de passe
    const motDePasseElement = document.getElementById('motDePasse');
    const passwordContainer = document.getElementById('passwordContainer');
    const passwordLength = document.getElementById('passwordLength');
    
    if (motDePasseElement && passwordContainer) {
        motDePasseElement.textContent = motDePasse;
        passwordContainer.style.display = 'block';
        if (passwordLength) {
            passwordLength.textContent = `${motDePasse.length} caractères`;
        }
        
        // Évaluer la force
        evaluerForceMotDePasse(motDePasse);
    }
    
    // Cacher le message de succès
    const successMessage = document.getElementById('successMessage');
    if (successMessage) successMessage.style.display = 'none';
}

// Fonction pour évaluer la force du mot de passe
function evaluerForceMotDePasse(motDePasse) {
    let force = 0;
    const strengthBar = document.getElementById('strengthBar');
    const strengthText = document.getElementById('strengthText');
    
    if (!strengthBar || !strengthText) return;
    
    // Critères de force
    if (motDePasse.length >= 12) force += 30;
    else if (motDePasse.length >= 10) force += 20;
    else if (motDePasse.length >= 8) force += 10;
    
    if (/[a-z]/.test(motDePasse)) force += 15;
    if (/[A-Z]/.test(motDePasse)) force += 20;
    if (/[0-9]/.test(motDePasse)) force += 15;
    if (/[^a-zA-Z0-9]/.test(motDePasse)) force += 20;
    
    // Limiter à 100
    force = Math.min(force, 100);
    
    // Mettre à jour la barre
    strengthBar.style.width = force + '%';
    
    // Changer la couleur et le texte
    if (force < 40) {
        strengthBar.style.backgroundColor = '#dc3545';
        strengthText.textContent = 'Faible';
        strengthText.style.color = '#dc3545';
    } else if (force < 70) {
        strengthBar.style.backgroundColor = '#ffc107';
        strengthText.textContent = 'Moyen';
        strengthText.style.color = '#ffc107';
    } else {
        strengthBar.style.backgroundColor = '#28a745';
        strengthText.textContent = 'Fort';
        strengthText.style.color = '#28a745';
    }
}

// Fonction pour copier le mot de passe
function copierMotDePasse() {
    const motDePasse = document.getElementById('motDePasse')?.textContent;
    const successMessage = document.getElementById('successMessage');
    
    if (motDePasse && motDePasse !== '********') {
        navigator.clipboard.writeText(motDePasse).then(() => {
            if (successMessage) {
                successMessage.style.display = 'block';
                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 2000);
            }
        }).catch(err => {
            // Fallback
            const textarea = document.createElement('textarea');
            textarea.value = motDePasse;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            
            if (successMessage) {
                successMessage.style.display = 'block';
                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 2000);
            }
        });
    }
}

// Validation de la date
document.addEventListener('DOMContentLoaded', function() {
    const dateInput = document.getElementById('dateNaissance');
    if (dateInput) {
        dateInput.addEventListener('change', function() {
            const dateSelectionnee = new Date(this.value);
            const dateActuelle = new Date();
            const errorMessage = document.getElementById('errorMessage');
            
            if (dateSelectionnee > dateActuelle) {
                if (errorMessage) {
                    errorMessage.style.display = 'block';
                    errorMessage.textContent = '❌ La date de naissance ne peut pas être dans le futur';
                }
                this.value = '';
                setTimeout(() => {
                    if (errorMessage) errorMessage.style.display = 'none';
                }, 3000);
            }
        });
    }
});

// Animation d'entrée
document.addEventListener('DOMContentLoaded', function() {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.style.opacity = '0';
        setTimeout(() => {
            page.style.transition = 'opacity 0.5s ease';
            page.style.opacity = '1';
        }, 100);
    });
});