import {Component} from 'react'
import {Result, Display} from '../../styledComponents'
import './index.css'

const fontSizesOptionsList = [
  {
    optionId: '8',
    displayText: '8',
  },
  {
    optionId: '12',
    displayText: '12',
  },
  {
    optionId: '16',
    displayText: '16',
  },
  {
    optionId: '20',
    displayText: '20',
  },
  {
    optionId: '24',
    displayText: '24',
  },
  {
    optionId: '28',
    displayText: '28',
  },
  {
    optionId: '32',
    displayText: '32',
  },
]
// Write your code here
class MemeGenerator extends Component {
  state = {
    fontSize: fontSizesOptionsList[0].optionId,
    url: '',
    topText: '',
    bottomText: '',
    showResult: false,
  }

  onChangeUrl = event => {
    this.setState({url: event.target.value})
  }

  onChangeTopText = event => {
    this.setState({topText: event.target.value})
  }

  onChangeBottomText = event => {
    this.setState({bottomText: event.target.value})
  }

  onChangeFontSize = event => {
    this.setState({fontSize: event.target.value})
  }

  onClickSubmit = event => {
    event.preventDefault()
    this.setState({
      showResult: true,
    })
  }

  render() {
    const {fontSize, url, topText, bottomText, showResult} = this.state
    return (
      <div className="app-container">
        {showResult && (
          <Result data-testid="meme" url={url}>
            <Display font={fontSize}>{topText}</Display>
            <Display font={fontSize}>{bottomText}</Display>
          </Result>
        )}
        <form className="main-container" onSubmit={this.onClickSubmit}>
          <h1 className="heading">Meme Generator</h1>
          <div className="input-container">
            <label htmlFor="imageUrl" className="labelText">
              Image URL
            </label>
            <br />
            <input
              type="text"
              value={url}
              placeholder="Enter the image URL"
              onChange={this.onChangeUrl}
              id="imageUrl"
              className="input-text"
            />
          </div>
          <div className="input-container">
            <label htmlFor="topText" className="labelText">
              Top Text
            </label>
            <br />
            <input
              type="text"
              value={topText}
              id="topText"
              onChange={this.onChangeTopText}
              placeholder="Enter the Top Text"
              className="input-text"
            />
          </div>
          <div className="input-container">
            <label htmlFor="bottomText" className="labelText">
              Bottom Text
            </label>
            <br />
            <input
              type="text"
              value={bottomText}
              id="bottomText"
              onChange={this.onChangeBottomText}
              placeholder="Enter the Bottom Text"
              className="input-text"
            />
          </div>
          <div className="input-container">
            <label htmlFor="fontSizeId" className="labelText">
              Font Size
            </label>
            <br />
            <select
              value={fontSize}
              className="input-text"
              onChange={this.onChangeFontSize}
              id="fontSizeId"
            >
              {fontSizesOptionsList.map(each => (
                <option key={each.optionId} value={each.optionId}>
                  {each.displayText}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn">
            Generate
          </button>
        </form>
      </div>
    )
  }
}
export default MemeGenerator
