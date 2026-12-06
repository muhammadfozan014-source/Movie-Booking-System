//  index and log in
 
 $(document).ready(function() {
            // User management functions
            const Auth = {
                users: JSON.parse(localStorage.getItem('theatreUsers')) || [],
                currentUser: localStorage.getItem('theatreCurrentUser') || null,
                
                init: function() {
                    this.checkLoginStatus();
                    this.setupEventListeners();
                },
                
                checkLoginStatus: function() {
                    if (this.currentUser) {
                        const user = this.users.find(u => u.email === this.currentUser);
                        if (user) {
                            $('#user-greeting').removeClass('d-none');
                            $('#username-display').text(user.firstName);
                            $('#auth-btn').addClass('d-none');
                            $('#logout-btn').removeClass('d-none');
                            return true;
                        }
                    }
                    $('#user-greeting').addClass('d-none');
                    $('#auth-btn').removeClass('d-none');
                    $('#logout-btn').addClass('d-none');
                    return false;
                },
                
                login: function(email, password) {
                    const user = this.users.find(u => u.email === email && u.password === password);
                    if (user) {
                        this.currentUser = user.email;
                        localStorage.setItem('theatreCurrentUser', this.currentUser);
                        this.checkLoginStatus();
                        $('#authModal').modal('hide');
                        return true;
                    }
                    return false;
                },
                
                signup: function(userData) {
                    if (this.users.some(u => u.email === userData.email)) {
                        return false; // Email already exists
                    }
                    
                    this.users.push(userData);
                    localStorage.setItem('theatreUsers', JSON.stringify(this.users));
                    
                    // Auto-login after signup
                    this.currentUser = userData.email;
                    localStorage.setItem('theatreCurrentUser', this.currentUser);
                    this.checkLoginStatus();
                    
                    return true;
                },
                
                logout: function() {
                    this.currentUser = null;
                    localStorage.removeItem('theatreCurrentUser');
                    this.checkLoginStatus();
                },
                
                setupEventListeners: function() {
                    // Auth button click
                    $('#auth-btn').click(() => {
                        $('#authModal').modal('show');
                        $('#login-tab').tab('show');
                    });
                    
                    // Logout button click
                    $('#logout-btn').click(() => {
                        this.logout();
                        alert('You have been logged out successfully!');
                    });
                    
                    // Login form submission
                    $('#loginForm').submit((e) => {
                        e.preventDefault();
                        const email = $('#loginEmail').val();
                        const password = $('#loginPassword').val();
                        
                        if (this.login(email, password)) {
                            alert('Login successful!');
                            $('#loginForm')[0].reset();
                        } else {
                            alert('Invalid email or password');
                        }
                    });
                    
                    // Signup form submission
                    $('#signupForm').submit((e) => {
                        e.preventDefault();
                        
                        const password = $('#signupPassword').val();
                        const confirmPassword = $('#confirmPassword').val();
                        
                        if (password !== confirmPassword) {
                            alert('Passwords do not match!');
                            return;
                        }
                        
                        if (!$('#acceptTerms').is(':checked')) {
                            alert('You must accept the terms and conditions');
                            return;
                        }
                        
                        const userData = {
                            firstName: $('#firstName').val(),
                            lastName: $('#lastName').val(),
                            email: $('#signupEmail').val(),
                            password: password
                        };
                        
                        if (this.signup(userData)) {
                            alert('Account created successfully! Welcome to Theatre Show.');
                            $('#signupForm')[0].reset();
                            $('#authModal').modal('hide');
                        } else {
                            alert('An account with this email already exists');
                        }
                    });
                    
                    // Switch between login/signup tabs
                    $('#authTabs a').click(function(e) {
                        e.preventDefault();
                        $(this).tab('show');
                    });
                }
            };
            
            // Initialize authentication
            Auth.init();
            
            // Your existing back-to-top functionality
            $(window).scroll(function() {
                if ($(this).scrollTop() > 400) {
                    $('#backToTop').fadeIn();
                } else {
                    $('#backToTop').fadeOut();
                }
            });
            
            $('#backToTop').click(function() {
                $('html, body').animate({ scrollTop: 0 }, 300);
                return false;
            });
        });
         $(document).ready(function() {
            
            $(window).scroll(function() {
                if ($(this).scrollTop() > 400) {
                    $('#back-top-btn').fadeIn();
                } else {
                    $('#back-top-btn').fadeOut();
                }
            });
        
            $('#back-top-btn').click(function() {
                $('html, body').animate({ scrollTop: 0 }, 300);
                return false;
            });
        });
        // queries
        $(document).ready(function(){
            $(".click-info").hide()
            $(".QA-h").removeClass("QA-H")

            $(".btn-1").click(function(){
                $(".info-1").toggle()
                $(".info-2").hide()
                $(".info-3").hide()
                $(".info-4").hide()
                $(".info-5").hide()
                $(".btn-1").toggleClass("Btn-1")
                $(".btn-2").removeClass("Btn-1")
                $(".btn-3").removeClass("Btn-1")
                $(".btn-4").removeClass("Btn-1")
                $(".btn-5").removeClass("Btn-1")
                $(".QA-h").addClass("QA-H")
            })
            
            $(".btn-2").click(function(){
                $(".info-1").hide()
                $(".info-2").toggle()
                $(".info-3").hide()
                $(".info-4").hide()
                $(".info-5").hide()
                $(".btn-1").removeClass("Btn-1")
                $(".btn-2").toggleClass("Btn-1")
                $(".btn-3").removeClass("Btn-1")
                $(".btn-4").removeClass("Btn-1")
                $(".btn-5").removeClass("Btn-1")
                $(".QA-h").addClass("QA-H")
            })
            
            $(".btn-3").click(function(){
                $(".info-1").hide()
                $(".info-2").hide()
                $(".info-3").toggle()
                $(".info-4").hide()
                $(".info-5").hide()
                $(".btn-1").removeClass("Btn-1")
                $(".btn-2").removeClass("Btn-1")
                $(".btn-3").toggleClass("Btn-1")
                $(".btn-4").removeClass("Btn-1")
                $(".btn-5").removeClass("Btn-1")
                $(".QA-h").addClass("QA-H")
            })
            
            $(".btn-4").click(function(){
                $(".info-1").hide()
                $(".info-2").hide()
                $(".info-3").hide()
                $(".info-4").toggle()
                $(".info-5").hide()
                $(".btn-1").removeClass("Btn-1")
                $(".btn-2").removeClass("Btn-1")
                $(".btn-3").removeClass("Btn-1")
                $(".btn-4").toggleClass("Btn-1")
                $(".btn-5").removeClass("Btn-1")
                $(".QA-h").addClass("QA-H")
            })
            
            $(".btn-5").click(function(){
                $(".info-1").hide()
                $(".info-2").hide()
                $(".info-3").hide()
                $(".info-4").hide()
                $(".info-5").toggle()
                $(".btn-1").removeClass("Btn-1")
                $(".btn-2").removeClass("Btn-1")
                $(".btn-3").removeClass("Btn-1")
                $(".btn-4").removeClass("Btn-1")
                $(".btn-5").toggleClass("Btn-1")
                $(".QA-h").addClass("QA-H")
            })

        })
        // award
        $(document).ready(function() {
            
    $(window).scroll(function() {
        if ($(this).scrollTop() > 400) {
            $('#backToTop').fadeIn();
        } else {
            $('#backToTop').fadeOut();
        }
    });

    $('#backToTop').click(function() {
        $('html, body').animate({ scrollTop: 0 }, 300);
        return false;
    });
});