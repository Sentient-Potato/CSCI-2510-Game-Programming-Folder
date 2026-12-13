class GenericLevel extends Scene {
    constructor() {
        super("#03002e")
        this.instantiate(new GameAreaGameObject(), new Vector2(0, 0), 0)
        this.instantiate(new MainGameObject(), new Vector2(1200, 200), 0)
        this.instantiate(new BossGameObject(), new Vector2(Globals.maxXcoordinate-200, -100), 0)
    
        //this.instantiate(new BossHealthBarGameObject(), new Vector2(250, 30))

        const bossHealthBar = this.instantiate(new BossHealthBarGameObject())
        bossHealthBar.transform.anchorMin = new Vector2(0.5, 0)
        bossHealthBar.transform.anchorMax = new Vector2(0.5, 0)
        bossHealthBar.transform.offsetUpperLeft = new Vector2(-400, 30)
        bossHealthBar.transform.offsetLowerRight = new Vector2(400, 60)
        
        this.instantiate(new LaserPoolGameObject())

        this.instantiate(new PowerUpPoolGameObject())

        this.instantiate(new PowerUpSpawnerGameObject())

        // Player ICON Heart
        const playerIconHeartGameObject = this.instantiate(new PlayerIconHeartGameObject())
        playerIconHeartGameObject.transform.anchorMin = new Vector2(0, 0)
        playerIconHeartGameObject.transform.anchorMax = new Vector2(0, 0)
        playerIconHeartGameObject.transform.offsetUpperLeft = new Vector2(3, 3)
        playerIconHeartGameObject.transform.offsetLowerRight = new Vector2(5.5, 5.5)

        // Player HEALTH
        const playerHealthGameObject = this.instantiate(new PlayerHealthGameObject())
        playerHealthGameObject.transform.anchorMin = new Vector2(0, 0)
        playerHealthGameObject.transform.anchorMax = new Vector2(0, 0)
        playerHealthGameObject.transform.offsetUpperLeft = new Vector2(65, 67)
        playerHealthGameObject.transform.offsetLowerRight = new Vector2(67.5, 69.5)

        // Points
        const pointsGameObject = this.instantiate(new PointsGameObject())
        pointsGameObject.transform.anchorMin = new Vector2(0, 0)
        pointsGameObject.transform.anchorMax = new Vector2(0, 0)
        pointsGameObject.transform.offsetUpperLeft = new Vector2(65, 135)
        pointsGameObject.transform.offsetLowerRight = new Vector2(66.5, 136.5)

        // const debugSceneController = new GameObject("DEBUG Scene Controller", [], "UI")
        // debugSceneController.addComponent(new DEBUGController())
        // this.instantiate(debugSceneController)
        this.instantiate(new DEBUGGameObject())
    }
}


/*
    const uiButton = this.instantiate(new UIButton())
    uiButton.transform.anchorMin = new Vector2(1, 1)
    uiButton.transform.anchorMax = new Vector2(1, 1)
    uiButton.transform.offsetUpperLeft = new Vector2(-150, -150)
    uiButton.transform.offsetLowerRight = new Vector2(-50, -50)

    uiButton.transform.anchorMin = new Vector2(.5, 1)
    uiButton.transform.anchorMax = new Vector2(.5, 1)
    uiButton.transform.offsetUpperLeft = new Vector2(150, -150)
    uiButton.transform.offsetLowerRight = new Vector2(250, -50)
*/


