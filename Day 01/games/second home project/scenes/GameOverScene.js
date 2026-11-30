class GameOverScene extends Scene{
    constructor(){
        super("#150421")
        const skullIcon = new RectGameObject("Skull Base", [], "UI")
        skullIcon.addComponent(new Polygon(), {fillStyle: "white", points: Assets.skull})
        skullIcon.transform.anchorMin = new Vector2(0.45, 0.45)
        skullIcon.transform.anchorMax = new Vector2(0.45, 0.45)
        skullIcon.transform.offsetUpperLeft = new Vector2(-3, -3)
        skullIcon.transform.offsetLowerRight = new Vector2(3, 3)
        this.instantiate(skullIcon)

        const skullEye1 = new RectGameObject("Skull Eye 1", [], "UI")
        skullEye1.addComponent(new Polygon(), {fillStyle: "#150421", points: Assets.roundSquare})
        skullEye1.transform.anchorMin = new Vector2(0.49, 0.55)
        skullEye1.transform.anchorMax = new Vector2(0.49, 0.55)
        skullEye1.transform.offsetLowerRight = new Vector2(1.5, 1.5)
        this.instantiate(skullEye1)

        const skullEye2 = new RectGameObject("Skull Eye 2", [], "UI")
        skullEye2.addComponent(new Polygon(), {fillStyle: "#150421", points: Assets.roundSquare})
        skullEye2.transform.anchorMin = new Vector2(0.55, 0.55)
        skullEye2.transform.anchorMax = new Vector2(0.55, 0.55)
        skullEye2.transform.offsetLowerRight = new Vector2(1.5, 1.5)
        this.instantiate(skullEye2)

        const skullNose = new RectGameObject("Skull Nose", [], "UI")
        skullNose.addComponent(new Polygon(), {fillStyle: "#150421", points: Assets.skullNose})
        skullNose.transform.anchorMin = new Vector2(0.519, 0.61)
        skullNose.transform.anchorMax = new Vector2(0.519, 0.61)
        skullNose.transform.offsetLowerRight = new Vector2(5, 5)
        this.instantiate(skullNose)
        
        const debugSceneController = new GameObject("DEBUG Scene Controller", [], "UI")
        debugSceneController.addComponent(new DEBUGSceneController())
        this.instantiate(debugSceneController)
    }
}
