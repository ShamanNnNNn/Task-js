class PrintButton extends React.Component {      
    constructor(props) {
        super(props);          
        this.print = this.print.bind(this);
    }
    
    print() {
        const { name, age } = this.props;
        console.log(`Name ${name}  Age: ${age}`);
    }
    
    render() {
        const { name, age } = this.props;
        return (
            <div> 
                <button onClick={this.print}>
                    Print {name}
                </button>
                <p>Возраст: {age}</p>
            </div>
        );
    }
}