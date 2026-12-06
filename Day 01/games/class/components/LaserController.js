class LaserController extends Component{
    timer = 0
    update(){
        this.timer += Time.deltaTime
        this.transform.position.y -= Time.deltaTime * 120

        if(this.transform.position.y < 50){
            this.gameObject.destroy()
        }

        // Collision check
        let myPosition = this.transform.position
        let enemyGameObjects = GameObject.findGameObjectsWithTag("Enemy")

        for (const enemyGameObject of enemyGameObjects){
            let enemyPosition = enemyGameObject.transform.position
            let distance = myPosition.minus(enemyPosition).magnitude

            if(distance < 20){
                this.gameObject.destroy()
                // enemyGameObject.destroy()
                let healthComponent = enemyGameObject.getComponent(Health)
                healthComponent.health --
                //Globals.points ++
                let gameObjects = GameObject.findGameObjectByType(Transform)
                for (const gameObject of gameObjects) {
                    gameObject.broadcastMessage("updatePoints", [1])
                }
            }
        }
    }

    blink() {

    }
}