class GameOverSceneController extends Component{
    start(){
        
    }
    update(){
        if (Input.keysDownThisFrame.includes("Enter") || Input.keysDownThisFrame.includes("NumpadEnter")) {
            SceneManager.nextScene = OpeningScene
        }  
    }

    // NEEDS TO RESET THE ENTIRE GAME
}