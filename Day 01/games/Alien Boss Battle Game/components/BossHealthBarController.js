class BossHealthBarController extends Component {  
    start() {
        this.maxWidth = this.transform.offsetLowerRight.x
    }

    update() {
        let bosses = GameObject.findGameObjectsWithTag("Boss")

        if (bosses.length == 0) {
            // Set to 0, do not destroy. Uses more memory if destroying and instantiating it rather than set to 0
            this.transform.offsetLowerRight.x = this.transform.offsetUpperLeft.x
            return
        }

        let bossHealth = bosses[0].getComponent(Health).health
        let healthPercent = bossHealth / Globals.bossMaxHealth

        healthPercent = Math.max(0, Math.min(1, healthPercent))

        this.transform.offsetLowerRight.x = this.transform.offsetUpperLeft.x + (this.maxWidth - this.transform.offsetUpperLeft.x) * healthPercent
    }
}