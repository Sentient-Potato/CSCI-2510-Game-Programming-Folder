class PowerUpPoolController extends Component{
    start(){
        const POWER_POOL_SIZE = 8

        this.powerUpPool = new ObjectPooler(() => {return this.createPowerUp()}, POWER_POOL_SIZE)
    }

    getPowerUp(powerType, position) {
        const powerUp = this.powerUpPool.get()
        const powerController = powerUp.getComponent(PowerUpController)

        powerController.pool = this.powerUpPool
        powerController.active = true

        powerController.setPowerType(powerType)

        powerUp.transform.position = position.clone()
        powerUp.layer = "power-ups"

        return powerUp
    }
    
    createPowerUp() {
        return instantiate(new PowerUpGameObject(), new Vector2(-1000, -1000))
    }
}
