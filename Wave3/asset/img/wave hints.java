<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wave</title>
    <link rel = "stylesheet" href ="style.css">
</head>
<body>
    <section class="showcase active">
            <header>
                <div class="logo">
                     <img src="horse.png" alt="">
                    </div>

                    <div class="toggle active"></div>
            </header> // header with a logo; logo div class = "toggle active"

          <video src="wave_recoded.mp4" autoplay mute loop></video> // video background video src

            <div class="overlay"></div> // video overlay effect as seperate class "overlay"

            <div class="text">  // after visual effect, we go text and button
            <h2>Champions</h2>
            <h3>are made in the ring</h3>
            <p>Upon the shore, the waves unfold,
                A timeless story, forever told.
                They rise with grace, they fall with ease,
                Whispering secrets to the breeze.
                
                They shimmer bright in the mornings glow,
                And softly gleam where moonlight shows.
                A dance eternal, to and fro,
                With depths unknown and undertow.
                
                They crash with power, a thunderous roar,
                Then kiss the sands, retreat once more.
                A rhythm pure, both wild and free,
                A liquid hymn to eternity.
               </p>
            <a href="#">JOIN NOW!</a> // button start with < a href = "#"> </a>
        </div> 

        <ul class="social"> // social links and menu, create links buttons with imag inside
        
            <li><a href=""><img src="Behanceicon.png" alt=""></a></li>
            <li><a href=""><img src="instgramicon.png" alt=""></a></li>
        </ul>
    </section>

   <div class="menu">
        <ul>
            <li><a href="">Home</a></li>
            <li><a href="">Introduce</a></li>
            <li><a href="">Lessons</a></li>
            <li><a href="">Destination</a></li>
        </ul>
    </div>
    <script>
        const menuToggle = document.querySelector('.toggle');
        const showcase = document.querySelector('.showcase');

        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            showcase.classList.toggle('active');

        })
        // here we want to creat a showcase sidebar with menuToggle;
        // step1: create .showcase format in CSS style, create menu class in html file.
        // step2: use script to select this two elements
        // step3: addEventListener, to make the toggle to listen for the click event
        // for example: menuToggle.classList.toggle('active');:
        // This toggles the active class on the menuToggle element.
        // If the class is not present, it adds it; if it's present, it removes it.
</body>
</html>