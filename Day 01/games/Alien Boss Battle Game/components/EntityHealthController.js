class EntityHealthController extends Component {
    // Mostly for player, but I can call the enemy health here too
    updatePlayerHealth(delta) {
        Globals.playerHealth -= delta

        let playerHealthPercent = (Globals.playerHealth / Globals.playerMaxHealth) * 100
        this.gameObject.getComponent(TextLabel).text = Math.round(playerHealthPercent) + "%"
    }

    updateEnemyHealth() {
        let enemy = GameObject.findGameObjectsWithTag("Enemy")
        let enemyHealth = enemy[0].getComponent(Health).health
        enemyHealth -= 1
    }
}