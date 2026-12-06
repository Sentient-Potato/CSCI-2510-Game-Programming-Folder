class DEBUGController extends Component{
    update(){
        if (Input.keysDownThisFrame.includes("Digit1")) {
            SceneManager.nextScene = WinningScene
        }
        if (Input.keysDownThisFrame.includes("Digit2")) {
            SceneManager.nextScene = GameOverScene
        }
        if (Input.keysDownThisFrame.includes("Digit3")) {
            SceneManager.nextScene = GenericLevel
        }
        if (Input.keysDownThisFrame.includes("Digit4")) {
            SceneManager.nextScene = OpeningScene
        }
    }
}
