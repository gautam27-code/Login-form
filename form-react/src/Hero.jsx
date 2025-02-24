import image from './assets/neoncity.jpg';

function Hero() {
  return (
    <>

        <div id="hero">
            <div id="h-left">
                <div style={{ marginTop: "18px" }}>
                    <h2>
                        <u>Let's Get Started!</u>
                    </h2>
                </div>

                <form id="user-form">
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" name="name" required />

                    <label htmlFor="email">Email</label>
                    <input type="text" id="email" name="email" required />

                    <label htmlFor="password">Enter password</label>
                    <input type="password" id="password" name="password" required />

                    <label htmlFor="date">Select date</label>
                    <input type="date" name="date" id="date" />

                    <label htmlFor="message">Message:</label>
                    <textarea name="message" id="message" rows="2"></textarea>
                    
                    <div>
                        <input type="checkbox" name="check" id="check" required />
                        <label htmlFor="check">Agree terms & conditions</label>
                    </div>

                    <button type="button" id="btn">
                        Save Details
                    </button>
                </form>
            </div>

            <div style={{
                backgroundImage: `url(${image})`,
                }} id='h-right'>
            </div>
        
        </div>

        <div id="page-2">
            <div class="output" id="output">
                <h3>JSON Output:</h3>
                <div id="jsonOutput"></div>
                <pre id="jsonOutput"></pre>
            </div>
        </div>

    </>

  );
}

export default Hero;
